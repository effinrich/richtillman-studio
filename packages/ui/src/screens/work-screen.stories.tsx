import type { Meta, StoryObj } from "@storybook/react-vite"
import { ButtonAnchor } from "../button"
import { SAMPLE_IN_DEVELOPMENT, SAMPLE_PROJECTS } from "../fixtures"
import { WorkScreen } from "./work-screen"

const meta: Meta<typeof WorkScreen> = {
  title: "Screens/Work",
  component: WorkScreen,
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj<typeof WorkScreen>

export const Default: Story = {
  args: {
    projects: SAMPLE_PROJECTS,
    inDevelopment: SAMPLE_IN_DEVELOPMENT,
    discussCta: (
      <ButtonAnchor href="/contact" variant="outline">
        Discuss a project
      </ButtonAnchor>
    ),
  },
}
