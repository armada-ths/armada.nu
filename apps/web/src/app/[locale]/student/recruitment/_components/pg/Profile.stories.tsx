import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Profile } from "./Profile"

const meta = {
  title: "Recruitment/Project Manager Profile",
  component: Profile,
  args: {
    profile: {
      name: "Alex Andersson",
      email: "alex@example.com",
      picture: "/icons/armada-icon.svg"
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

export const Editorial: Story = {
  args: {
    role: "Project Manager 2027",
    body: "Hi, **{{pmFirstName}}**. [Send me an email](mailto:{{pmEmail}})."
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Project Manager 2027")).toBeVisible()
    await expect(canvas.getByText("Alex", { selector: "strong" })).toBeVisible()
    await expect(
      canvas.getByRole("link", { name: "Send me an email" })
    ).toHaveAttribute("href", "mailto:alex@example.com")
  }
}
