/**
 * Where the ATS-safe resume PDF is served from.
 *
 * The PDF is a binary: it cannot be pushed through the API this repository is
 * maintained with, and a deploy does not regenerate it. Point this at an object
 * store (S3, R2, anywhere that serves a file) and updating the resume becomes an
 * upload rather than a deploy. The PDF now lives on its own subdomain, so the
 * site no longer depends on a binary committed to this repository.
 */
export const RESUME_PDF_URL = "https://resume.richtillman.xyz/Rich_Tillman_Resume.pdf"
