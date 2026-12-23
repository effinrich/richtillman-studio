import { Heading } from "forgekit-ui"

interface Props {
  title: string
}

export function PageTitle({ title }: Props) {
  return (
    <Heading as="h1" id="_top" size="xl" className="forge-page-title">
      {title}
    </Heading>
  )
}
