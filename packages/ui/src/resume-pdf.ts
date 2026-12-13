/**
 * Where the ATS-safe resume PDF is served from.
 *
 * The PDF is a binary: it cannot be pushed through the API this repository is
 * maintained with, and a deploy does not regenerate it. Point this at an object
 * store (S3, R2, anywhere that serves a file) and updating the resume becomes an
 * upload rather than a deploy. The path below is the copy committed in public/.
 */
export const RESUME_PDF_URL = "/resume/rich-tillman.pdf"
