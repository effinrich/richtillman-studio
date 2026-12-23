import { Button } from "forgekit-ui"

interface PaginationLink {
  href: string
  label: string
}

interface Props {
  prev: PaginationLink | null
  next: PaginationLink | null
  dir: "ltr" | "rtl"
  previousLabel: string
  nextLabel: string
}

export function Pagination({ prev, next, dir, previousLabel, nextLabel }: Props) {
  return (
    <div className="pagination-links forge-pagination print:hidden" dir={dir}>
      {prev && (
        <Button asChild variant="outline" size="md" className="forge-pagination-link">
          <a href={prev.href} rel="prev">
            <span className="forge-pagination-arrow" aria-hidden="true">
              {dir === "rtl" ? "→" : "←"}
            </span>
            <span className="forge-pagination-text">
              <span className="forge-pagination-label">{previousLabel}</span>
              <span className="forge-pagination-title">{prev.label}</span>
            </span>
          </a>
        </Button>
      )}
      {next && (
        <Button
          asChild
          variant="outline"
          size="md"
          className="forge-pagination-link forge-pagination-next"
        >
          <a href={next.href} rel="next">
            <span className="forge-pagination-text">
              <span className="forge-pagination-label">{nextLabel}</span>
              <span className="forge-pagination-title">{next.label}</span>
            </span>
            <span className="forge-pagination-arrow" aria-hidden="true">
              {dir === "rtl" ? "←" : "→"}
            </span>
          </a>
        </Button>
      )}
    </div>
  )
}
