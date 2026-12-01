import { P } from "@/app/_components/Paragraph"
import { otFaqText } from "@/i18n/dictionaries"
import { getRequestLocale } from "@/lib/i18n-server"

import { FAQSection } from "./FAQSection"

export async function OTRecruitment() {
  const locale = await getRequestLocale()

  return (
    <>
      <P className="mt-4">{otFaqText[locale].description}</P>
      <FAQSection />
    </>
  )
}
