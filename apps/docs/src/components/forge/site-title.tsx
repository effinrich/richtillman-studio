import { Badge, Heading } from "forgekit-ui"

interface Props {
  href: string
  title: string
}

export function SiteTitle({ href, title }: Props) {
  return (
    <a href={href} className="site-title">
      <Heading as="span" size="sm" className="site-title-name">
        {title}
      </Heading>
      <Badge tone="emerald" className="site-title-tag">
        Docs
      </Badge>
    </a>
  )
}
