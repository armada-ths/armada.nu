import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { RecruitmentRollingBanner } from "./RecruitmentRollingBanner"

const now = Date.now()
const meta = {
  title: "Recruitment/Rolling Banner",
  component: RecruitmentRollingBanner,
  args: {
    initialNow: now,
    endTime: now + 4 * 24 * 60 * 60 * 1000 + 10000
  }
} satisfies Meta<typeof RecruitmentRollingBanner>

export default meta
type Story = StoryObj<typeof meta>

export const SwedishHost: Story = {
  args: { recruitmentType: "host" },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText(/VÄRDANSÖKAN STÄNGER OM/)[0]).toBeVisible()
  }
}

export const SwedishOperationsTeam: Story = {
  args: { recruitmentType: "ot" },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByText(/ANSÖKAN TILL OPERATIONS TEAM STÄNGER OM/)[0]
    ).toBeVisible()
  }
}

export const SwedishProjectGroup: Story = {
  args: { recruitmentType: "pg" },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByText(/ANSÖKAN TILL PROJEKTGRUPPEN STÄNGER OM/)[0]
    ).toBeVisible()
  }
}

export const Unclassified: Story = {
  globals: { locale: "en" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText(/^APPLICATIONS CLOSE IN/)[0]).toBeVisible()
  }
}

export const ClosedOperationsTeam: Story = {
  args: { recruitmentType: "ot", endTime: now - 1000 },
  globals: { locale: "en" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByText("OPERATIONS TEAM APPLICATIONS ARE CLOSED")[0]
    ).toBeVisible()
  }
}
