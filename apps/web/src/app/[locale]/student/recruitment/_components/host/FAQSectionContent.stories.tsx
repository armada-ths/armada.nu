import { Page } from "@/components/shared/Page"
import { hostFaqText } from "@/i18n/dictionaries"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, userEvent } from "storybook/test"

import { FAQSectionContent } from "./FAQSectionContent"

const meta = {
  title: "Recruitment/Host FAQ",
  component: FAQSectionContent,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    locale: "en",
    fairDays: ["2026-11-17", "2026-11-18"]
  },
  decorators: [
    Story => (
      <Page.Boundary>
        <div className="flex flex-col" data-testid="recruitment-content">
          <Story />
        </div>
      </Page.Boundary>
    )
  ],
  play: async ({ args, canvas }) => {
    const { timeQuestion, timeIntro } = hostFaqText[args.locale]
    const question = canvas.getByRole("button", { name: timeQuestion })
    const item = question.closest('[data-slot="accordion-item"]')
    const section = canvas.getByTestId("recruitment-content")
    await expect(item?.getBoundingClientRect().width).toBeCloseTo(
      section.getBoundingClientRect().width
    )
    await userEvent.click(question)
    const intro = canvas.getByText(timeIntro)
    await expect(intro).toBeVisible()
    const content = intro.parentElement
    if (!content) throw new Error("Missing FAQ answer container")
    const { paddingLeft, paddingRight } = getComputedStyle(content)
    await expect(intro.getBoundingClientRect().width).toBeCloseTo(
      content.getBoundingClientRect().width -
        parseFloat(paddingLeft) -
        parseFloat(paddingRight)
    )
  }
} satisfies Meta<typeof FAQSectionContent>

export default meta
type Story = StoryObj<typeof meta>

export const Desktop: Story = {
  globals: { viewport: { value: "desktop", isRotated: false } }
}

export const SwedishMobile: Story = {
  args: { locale: "sv" },
  globals: { locale: "sv", viewport: { value: "mobile", isRotated: false } }
}

export const EditorialWithFairDates: Story = {
  args: {
    locale: "sv",
    fairDays: ["2027-11-17", "2027-11-18"],
    items: [
      {
        id: "fair",
        question: { en: "When is the fair?", sv: "När är mässan?" },
        answer: {
          en: "**Fair days ({{fairDates}}):** Join us.",
          sv: "**Mässdagar ({{fairDates}}):** Var med."
        }
      }
    ]
  },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "När är mässan?" })
    )
    await expect(canvas.getByText("Mässdagar (17–18 nov.):")).toBeVisible()
    await expect(canvas.getByText("Var med.", { exact: false })).toBeVisible()
  }
}

export const EditorialWithoutFairDates: Story = {
  args: { ...EditorialWithFairDates.args, fairDays: [] },
  globals: { locale: "sv" },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "När är mässan?" })
    )
    await expect(canvas.getByText("Mässdagar:")).toBeVisible()
    await expect(
      canvas.queryByText("{{fairDates}}", { exact: false })
    ).not.toBeInTheDocument()
  }
}
