import { P } from "@/app/_components/Paragraph"
import { otFaqText } from "@/i18n/dictionaries"
import type { Locale } from "@armada/shared/i18n/routing"

export function OTRoleTypes({ locale }: { locale: Locale }) {
  const dict = otFaqText[locale]

  return (
    <>
      <P className="mt-4">{dict.intro}</P>
      <P className="mt-4">
        <strong>{dict.leader}:</strong> {dict.leaderBody}
      </P>
      <P className="mt-4">
        <strong>{dict.coordinator}:</strong> {dict.coordinatorBody}
      </P>
    </>
  )
}
