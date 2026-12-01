import { otFaqText } from "@/i18n/dictionaries"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { OTRoleTypes } from "./OTRoleTypes"

const meta = {
  title: "Recruitment/Operations Team Roles",
  component: OTRoleTypes,
  args: { locale: "en" }
} satisfies Meta<typeof OTRoleTypes>

export default meta
type Story = StoryObj<typeof meta>

export const Swedish: Story = {
  args: { locale: "sv" },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(otFaqText.sv.intro)).toBeVisible()
    await expect(canvas.getByText(otFaqText.sv.leader + ":")).toBeVisible()
    await expect(canvas.getByText(otFaqText.sv.coordinator + ":")).toBeVisible()
  }
}
