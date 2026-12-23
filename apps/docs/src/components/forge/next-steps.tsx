import { Card, Link } from "forgekit-ui"

export interface NextStep {
  href: string
  label: string
  description: string
}

interface Props {
  items: NextStep[]
}

export function NextSteps({ items }: Props) {
  return (
    <div className="forge-next-steps not-content">
      {items.map((item) => (
        <Card
          key={item.href}
          variant="outline"
          size="sm"
          title={<Link href={item.href}>{item.label}</Link>}
          description={item.description}
        />
      ))}
    </div>
  )
}
