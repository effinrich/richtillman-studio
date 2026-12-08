import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"

import { Button } from "./button"

const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  component: Button,
  parameters: {
    layout: "centered"
  }
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { children: "See selected work", variant: "Primary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("button", { name: "See selected work" })).toBeInTheDocument()
  }
}

export const Glass: Story = {
  args: { children: "Get in touch", variant: "Glass" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("button", { name: "Get in touch" })).toBeInTheDocument()
  }
}

export const Outline: Story = {
  args: { children: "Discuss a project", variant: "Outline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("button", { name: "Discuss a project" })).toBeInTheDocument()
  }
}

export const Disabled: Story = {
  args: { children: "Sending...", variant: "Primary", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("button", { name: "Sending..." })).toBeDisabled()
  }
}
