import { LocalizedText } from "@/i18n/text"
import { P } from "@/app/_components/Paragraph"
import { Page } from "@/components/shared/Page"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"

import type { Locale } from "@armada/shared/i18n/routing"

import { otFaqText } from "@/i18n/dictionaries"

export function FAQSection({ locale }: { locale: Locale }) {
  const dict = otFaqText[locale]

  return (
    <div className="mt-10 w-full">
      <Page.Header className="text-licorice mb-2 text-3xl">
        <LocalizedText id="fAQ" />
      </Page.Header>
      <Accordion type="single" collapsible className="space-y-3">
        <AccordionItem value="faq-1">
          <AccordionTrigger>{dict.workQuestion}</AccordionTrigger>
          <AccordionContent>
            <P className="mt-0">{dict.workBody}</P>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
