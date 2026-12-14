#!/usr/bin/env python3
"""Build the resume, verify the PDF, and upload it to Cloudflare R2.

Run this after any change to build_resume_v10.py or atlas.json. It refuses to
upload a PDF that fails the checks, so a stale or malformed file never reaches
the URL the site links to.

    python3 publish_resume_pdf.py --bucket rich-tillman-resume

Environment:
    RESUME_PDF_PUBLIC_URL  the public URL the object is served from, printed at
                           the end so it can be pasted into RESUME_PDF_URL.
"""
import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

from pypdf import PdfReader

OUT = Path(__file__).resolve().parent
PDF = OUT / "Rich_Tillman_Resume.pdf"
OBJECT = "rich-tillman.pdf"

FORBIDDEN = re.compile("[\u2014\u2013\u2018\u2019\u201c\u201d]")


def verify(path: Path) -> list[str]:
    """Every check that has ever caught a real defect, in one place."""
    problems: list[str] = []
    reader = PdfReader(str(path))
    text = " ".join((page.extract_text() or "") for page in reader.pages)
    flat = re.sub(r"\s+", " ", text)

    first = flat.strip()[:40]
    if not first.startswith("Rich Tillman"):
        problems.append(f"the header does not start with 'Rich Tillman': {first!r}")
    if flat.count("RICH TILLMAN"):
        problems.append("the all-caps header is back; an ATS autofills the name from it")
    if len(reader.pages) > 4:
        problems.append(f"{len(reader.pages)} pages, expected 4 or fewer")
    if FORBIDDEN.search(text):
        problems.append("an em dash, en dash or curly quote is in the PDF")
    for name in ("Mercor", "micro1", "Handshake", "Terac", "OpenAI", "Anthropic"):
        if re.search(r"\b" + name + r"\b", text, re.I):
            problems.append(f"a client name is on the page: {name}")
    return problems


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--bucket", required=True, help="the R2 bucket name")
    ap.add_argument("--skip-build", action="store_true", help="upload the PDF already on disk")
    args = ap.parse_args()

    if not args.skip_build:
        print("building the resume variants...")
        subprocess.run([sys.executable, str(OUT / "build_resume_v10.py")], check=True, cwd=OUT)
        subprocess.run([sys.executable, str(OUT / "cleanup" / "make_copies.py")], check=True, cwd=OUT)

    if not PDF.exists():
        print(f"no PDF at {PDF}", file=sys.stderr)
        return 1

    problems = verify(PDF)
    if problems:
        print("refusing to upload:")
        for p in problems:
            print(f"  - {p}")
        return 1

    print(f"verified {PDF.name}: {PDF.stat().st_size} bytes, {len(PdfReader(str(PDF)).pages)} pages")

    cmd = [
        "wrangler", "r2", "object", "put",
        f"{args.bucket}/{OBJECT}",
        "--file", str(PDF),
        "--content-type", "application/pdf",
    ]
    print("uploading:", " ".join(cmd))
    subprocess.run(cmd, check=True)

    base = os.environ.get("RESUME_PDF_PUBLIC_URL", "").rstrip("/")
    if base:
        print(f"\nset RESUME_PDF_URL to: {base}/{OBJECT}")
    else:
        print("\nset RESUME_PDF_PUBLIC_URL to the bucket's public base URL to print the link")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
