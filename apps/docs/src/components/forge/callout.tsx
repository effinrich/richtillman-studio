import { Alert, type AlertTone } from "forgekit-ui"

interface Props {
  title: string
  description: string
  tone?: AlertTone
}

export function Callout({ title, description, tone = "info" }: Props) {
  return (
    <div className="forge-callout not-content">
      <Alert tone={tone} title={title} description={description} />
    </div>
  )
}
