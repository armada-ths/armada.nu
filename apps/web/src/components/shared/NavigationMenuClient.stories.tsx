import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DateTime } from "luxon"
import { expect, waitFor, within } from "storybook/test"

import { COMING_SOON_TEXT } from "./ComingSoonPage"
import { NavigationMenuClient } from "./NavigationMenuClient"

const today = DateTime.now().setZone("Europe/Stockholm")
const currentYear = today.year

const meta = {
  title: "Shared/NavigationMenu",
  component: NavigationMenuClient,
  parameters: {
    layout: "fullscreen"
  },
  tags: ["autodocs"],
  args: {
    signupUrl: "https://app.eventro.se/register/armada",
    fairStartDate: today.plus({ days: 1 }).toISODate(),
    exhibitorPackagesEnabled: true,
    exhibitorEventsEnabled: true,
    eventsEnabled: true,
    mapEnabled: true,
    atFairEnabled: true,
    exhibitorPageEnabled: true,
    studentRecruitmentEnabled: true,
    exhibitorMainEnabled: true,
    exhibitorTimelineEnabled: true,
    exhibitorSignupEnabled: true,
    aboutPageEnabled: true,
    aboutTeamEnabled: true,
    blogEnabled: true,
    historyTimelineEnabled: true
  },
  render: args => (
    <div className="bg-coconut min-h-112 pb-10">
      <NavigationMenuClient {...args} />
      <div className="mx-auto max-w-5xl px-6 pt-28">
        <h1 className="font-bebas-neue text-melon text-5xl">
          Storybook navigation preview
        </h1>
        <p className="mt-4 max-w-2xl">
          This filler content keeps the fixed header in a realistic layout while
          you inspect desktop navigation states.
        </p>
      </div>
    </div>
  )
} satisfies Meta<typeof NavigationMenuClient>

export default meta
type Story = StoryObj<typeof meta>

export const AllSectionsEnabled: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: "For Students"
    })

    trigger.focus()
    await userEvent.keyboard("{Enter}")

    await expect(
      canvas.getByText("Look at the companies attending the fair")
    ).toBeInTheDocument()
    await expect(
      canvas.getByText(
        `Join Armada. See which roles are available ${currentYear}`
      )
    ).toBeInTheDocument()

    await userEvent.keyboard("{ArrowDown}")
    await expect(
      canvas.getByRole("link", { name: /^Exhibitors/ })
    ).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(canvas.getByRole("link", { name: /^Events/ })).toHaveFocus()
    await userEvent.keyboard("{ArrowUp}")
    await expect(
      canvas.getByRole("link", { name: /^Exhibitors/ })
    ).toHaveFocus()
    await userEvent.keyboard("{End}")
    await expect(
      canvas.getByRole("link", { name: /^At the Fair/ })
    ).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await expect(trigger).toHaveFocus()
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.keyboard("{Enter}")

    // Verify the snapshot state outlasts Radix's 150 ms close timer.
    await new Promise(resolve => setTimeout(resolve, 250))
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.getByRole("link", { name: /^Exhibitors/ })
    ).toBeVisible()
  }
}

export const RecruitmentFromFairDay: Story = {
  globals: { locale: "sv" },
  args: { fairStartDate: today.toISODate() },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "För studenter" }))

    await expect(
      canvas.getByText(
        `Gå med i Armada. Se vilka roller som är öppna ${currentYear + 1}`
      )
    ).toBeInTheDocument()
  }
}

export const WithComingSoonItem: Story = {
  args: {
    mapEnabled: false
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: "For Students"
    })

    await userEvent.click(trigger)

    await expect(canvas.getByText(COMING_SOON_TEXT)).toBeInTheDocument()
    await expect(
      canvas.queryByRole("link", { name: /^Map/ })
    ).not.toBeInTheDocument()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
  }
}

export const MobileClosesOnNavigation: Story = {
  globals: { viewport: { value: "mobile", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("button", { name: "Navigation menu" })
    await userEvent.click(menu)
    const body = within(document.body)
    const sheet = await body.findByRole("dialog")
    await userEvent.click(
      within(sheet).getByRole("button", { name: "For Students" })
    )
    await expect(menu).toHaveAttribute("aria-expanded", "true")
    within(sheet)
      .getByRole("link", { name: /^Exhibitors/ })
      .focus()
    await userEvent.keyboard("{Enter}")
    await waitFor(() => {
      expect(menu).toHaveAttribute("aria-expanded", "false")
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    })
  }
}
