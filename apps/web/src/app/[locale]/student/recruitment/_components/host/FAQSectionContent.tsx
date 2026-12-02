import { uiText } from "@/i18n/ui"
import { LocalizedText } from "@/i18n/text"
import { P } from "@/app/_components/Paragraph"
import { Page } from "@/components/shared/Page"

import type { Locale } from "@armada/shared/i18n/routing"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import type { RecruitmentFAQItem } from "@/components/shared/hooks/api/recruitmentEditorial"
import { EditorialFAQ } from "../shared/EditorialFAQ"
import { formatFairDateRange } from "../shared/editorialCopy"

import { hostFaqText } from "@/i18n/dictionaries"

export function FAQSectionContent({
  locale,
  fairDays,
  items
}: {
  locale: Locale
  fairDays: readonly string[]
  items?: RecruitmentFAQItem[] | null
}) {
  if (items != null)
    return <EditorialFAQ items={items} locale={locale} fairDays={fairDays} />

  const dict = hostFaqText[locale]
  const range = formatFairDateRange(fairDays, locale)

  return (
    <div className="mt-10 w-full">
      <Page.Header className="text-melon mb-2 text-3xl">
        <LocalizedText id="fAQ" />
      </Page.Header>
      <Accordion type="single" collapsible className="space-y-3">
        <AccordionItem value="faq-1">
          <AccordionTrigger>{dict.timeQuestion}</AccordionTrigger>
          <AccordionContent>
            <P className="mt-0">{dict.timeIntro}</P>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>
                <strong>{uiText(locale, "october")}:</strong> {dict.october}
              </li>
              <li>
                <strong>
                  <LocalizedText id="november" />
                </strong>{" "}
                {dict.november}
              </li>
              <li>
                <strong>
                  {dict.constructionWeekend} <LocalizedText id="1415Nov" />
                </strong>{" "}
                {dict.constructionBody}
              </li>
              <li>
                <strong>
                  {uiText(locale, "fairDaysLabel", { dates: range }).replace(
                    " ()",
                    ""
                  )}
                </strong>{" "}
                {dict.fairDaysBody}
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>{dict.processQuestion}</AccordionTrigger>
          <AccordionContent>
            <P className="mt-0">{dict.processBody}</P>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
