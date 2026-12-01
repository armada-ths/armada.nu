import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Profile } from "./Profile"

const meta = {
  title: "Recruitment/Project Manager Profile",
  component: Profile,
  args: {
    profile: {
      id: 1,
      name: "Alex Andersson",
      role: "Project Manager",
      email: "alex@example.com",
      picture: "/icons/armada-icon.svg",
      linkedin_url: null
    }
  }
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

export const SwedishMobile: Story = {
  globals: { locale: "sv", viewport: { value: "mobile", isRotated: false } },
  play: async ({ canvas }) => {
    await expect(
      canvas
        .getAllByText("Projektledare, Armada")
        .some(element => element.checkVisibility())
    ).toBe(true)
    await expect(canvas.getByRole("link")).toHaveAttribute(
      "href",
      "mailto:alex@example.com"
    )
  }
}
