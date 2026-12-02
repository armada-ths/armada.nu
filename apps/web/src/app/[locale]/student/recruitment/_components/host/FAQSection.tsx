import type { RecruitmentFAQItem } from "@/components/shared/hooks/api/recruitmentEditorial"
import { fetchDates } from "@/components/shared/hooks/api/useDates"
import { getRequestLocale } from "@/lib/i18n-server"

import { FAQSectionContent } from "./FAQSectionContent"

export async function FAQSection({
  items
}: {
  items?: RecruitmentFAQItem[] | null
}) {
  const locale = await getRequestLocale()
  const dates = await fetchDates()

  return (
    <FAQSectionContent
      locale={locale}
      fairDays={dates?.fair.days ?? []}
      items={items}
    />
  )
}
