import type { RecruitmentCopy } from "@/components/shared/hooks/api/recruitmentEditorial"
import { localizedText, type Locale } from "@armada/shared/i18n/routing"
import { DateTime } from "luxon"

export function recruitmentCopy(
  copy: RecruitmentCopy | null | undefined,
  locale: Locale
) {
  return localizedText(locale, copy?.en, copy?.sv)
}

export function formatFairDateRange(
  fairDays: readonly string[],
  locale: Locale
) {
  const dates = fairDays
    .map(day => DateTime.fromISO(day, { zone: "Europe/Stockholm", locale }))
    .filter(date => date.isValid)
    .sort((a, b) => a.toMillis() - b.toMillis())
  const first = dates[0]
  const last = dates.at(-1)
  if (!first || !last) return ""

  if (first.hasSame(last, "day")) return first.toFormat("d MMM")
  const start = first.hasSame(last, "month") ? "d" : "d MMM"
  return `${first.toFormat(start)}–${last.toFormat("d MMM")}`
}

export function fillRecruitmentEmail(
  markdown: string,
  token: "pmEmail" | "hrEmail",
  email: string | null | undefined
) {
  const placeholder = `mailto:{{${token}}}`
  if (email?.trim()) {
    const address = encodeURIComponent(email.trim()).replace(/%40/g, "@")
    return markdown.replaceAll(placeholder, `mailto:${address}`)
  }
  return markdown.replace(
    /\[([^\]\n]+)\]\(mailto:\{\{(?:pmEmail|hrEmail)\}\}\)/g,
    (match, label: string) => (match.includes(placeholder) ? label : match)
  )
}
