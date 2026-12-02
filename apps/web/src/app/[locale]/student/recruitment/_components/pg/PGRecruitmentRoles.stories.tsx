import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent, within } from "storybook/test"

import { PGRecruitmentRoles } from "./PGRecruitmentRoles"

const meta = {
  title: "Recruitment/Project Group Roles",
  component: PGRecruitmentRoles,
  tags: ["autodocs"],
  args: {
    locale: "en",
    recruitment: {
      recruitmentType: "pg",
      name: "Project Group Recruitment",
      link: "https://example.com/apply",
      start_date: "2026-12-01",
      end_date: "2027-01-31",
      groupNamesSv: { "Fair & Logistics": "Mässa och logistik" },
      groups: {
        "Business Relations & Events": [
          { name: "Head of Events", description: "Plan the event programme." }
        ],
        "Fair & Logistics": [
          {
            name: "Head of Logistics",
            nameSv: "Logistikansvarig",
            description: "Plan logistics for the fair.",
            descriptionSv: "Planera logistiken för mässan."
          }
        ],
        "Marketing & Communications": [
          { name: "Head of Web", description: "Lead the web team." }
        ]
      }
    }
  }
} satisfies Meta<typeof PGRecruitmentRoles>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {
  globals: { locale: "en" },
  play: async ({ canvas }) => {
    for (const [heading, description, role] of [
      ["Business Relations & Events", "Armada's core focus", "Head of Events"],
      ["Fair & Logistics", "Armada is a huge apparatus", "Head of Logistics"],
      [
        "Marketing & Communications",
        "Our fair, events and organisation",
        "Head of Web"
      ]
    ]) {
      const group = within(
        canvas.getByText(heading, { exact: true }).parentElement!
      )
      await expect(group.getByText(description, { exact: false })).toBeVisible()
      await expect(group.getByRole("button", { name: role })).toBeVisible()
    }
  }
}

export const Swedish: Story = {
  args: { locale: "sv" },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    const group = within(
      canvas.getByText("Mässa och logistik", { exact: true }).parentElement!
    )
    await expect(
      group.getByText("Armada är ett stort arrangemang", { exact: false })
    ).toBeVisible()
    await userEvent.click(
      group.getByRole("button", { name: "Logistikansvarig" })
    )
    await expect(
      group.getByText("Planera logistiken för mässan.")
    ).toBeVisible()
  }
}
