import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { RecruitmentDescription } from "./RecruitmentDescription"

const meta = {
  title: "Recruitment/Project Group Description",
  component: RecruitmentDescription,
  tags: ["autodocs"]
} satisfies Meta<typeof RecruitmentDescription>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {
  globals: { locale: "en" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Armada 2027 Project Groups")).toBeVisible()
    await expect(
      canvas.queryByText("Armada is a huge apparatus", { exact: false })
    ).not.toBeInTheDocument()
    await expect(
      canvas.getByText("Armada 2027 is organised into three groups", {
        exact: false
      })
    ).toBeVisible()
  }
}

export const Swedish: Story = {
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Armadas projektgrupper 2027")).toBeVisible()
    await expect(
      canvas.queryByText("Armada är ett stort arrangemang", { exact: false })
    ).not.toBeInTheDocument()
    await expect(
      canvas.getByText("Armada 2027 är organiserat i tre grupper", {
        exact: false
      })
    ).toBeVisible()
  }
}
