import { LocalizedText } from "@/i18n/text"
import { Page } from "@/components/shared/Page"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import type { RecruitmentFAQItem } from "@/components/shared/hooks/api/recruitmentEditorial"
import type { Locale } from "@armada/shared/i18n/routing"

import { formatFairDateRange, recruitmentCopy } from "./editorialCopy"
import { RecruitmentMarkdown } from "./RecruitmentMarkdown"

export function EditorialFAQ({
  items,
  locale,
  fairDays = []
}: {
  items: RecruitmentFAQItem[]
  locale: Locale
  fairDays?: readonly string[]
}) {
  if (items.length === 0) return null
  const dates = formatFairDateRange(fairDays, locale)

  return (
    <div className="mt-10 w-full">
      <Page.Header className="text-melon mb-2 text-3xl">
        <LocalizedText id="fAQ" />
      </Page.Header>
      <Accordion type="single" collapsible className="space-y-3">
        {items.map(item => {
          const answer = recruitmentCopy(item.answer, locale) ?? ""
          const renderedAnswer = dates
            ? answer.replaceAll("{{fairDates}}", dates)
            : answer
                .replace(/[ \t]*\(\{\{fairDates\}\}\)/g, "")
                .replaceAll("{{fairDates}}", "")
          return (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>
                {recruitmentCopy(item.question, locale)}
              </AccordionTrigger>
              <AccordionContent>
                <RecruitmentMarkdown>{renderedAnswer}</RecruitmentMarkdown>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}
