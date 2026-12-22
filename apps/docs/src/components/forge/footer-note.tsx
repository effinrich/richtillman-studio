import { Code, Text } from "forgekit-ui"

interface Props {
  commit: string
}

export function FooterNote({ commit }: Props) {
  return (
    <div className="forge-source">
      <Text size="xs" tone="muted">
        Documentation for ForgeKit Bridge. Content is traced to the forgekit-bridge-v2 repository at
        commit <Code>{commit.slice(0, 7)}</Code> (<span>{commit}</span>).
      </Text>
    </div>
  )
}
