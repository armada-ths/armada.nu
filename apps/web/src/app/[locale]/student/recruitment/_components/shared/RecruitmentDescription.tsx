import type { RecruitmentEditorial } from "@/components/shared/hooks/api/recruitmentEditorial"
import { Page } from "@/components/shared/Page"
import { P } from "@/app/_components/Paragraph"
import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"

import { getRequestLocale } from "@/lib/i18n-server"
import { Link } from "@armada/shared/i18n/navigation"

import { recruitmentDescriptionText } from "@/i18n/dictionaries"

import { fillRecruitmentEmail, recruitmentCopy } from "./editorialCopy"
import { RecruitmentMarkdown } from "./RecruitmentMarkdown"

export async function RecruitmentDescription({
  content
}: {
  content?: RecruitmentEditorial
}) {
  const locale = await getRequestLocale()
  const dict = recruitmentDescriptionText[locale]
  const intro = recruitmentCopy(content?.intro, locale)
  const heading = recruitmentCopy(content?.heading, locale)
  const organization =
    intro == null || intro.includes("{{hrEmail}}")
      ? await fetchOrganization()
      : []

  const hrHead = organization
    .flatMap(group => group.people)
    .find(person => {
      const role = person.role.toLowerCase()
      return role.includes("head of human resources")
    })

  if (intro != null) {
    return (
      <div>
        {heading && (
          <Page.Header tier="secondary" className="text-melon">
            {heading}
          </Page.Header>
        )}
        <RecruitmentMarkdown>
          {fillRecruitmentEmail(intro, "hrEmail", hrHead?.email)}
        </RecruitmentMarkdown>
      </div>
    )
  }

  return (
    <div>
      {heading && (
        <Page.Header tier="secondary" className="text-melon">
          {heading}
        </Page.Header>
      )}
      <P className="mt-4">{dict.paragraphs[0]}</P>
      <P className="mt-4">{dict.paragraphs[1]}</P>
      <P className="mt-4">{dict.paragraphs[2]}</P>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        {dict.benefits.map(benefit => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <P className="mt-5">
        {dict.closingPrefix}{" "}
        <Link className="underline hover:no-underline" href={"/about"}>
          {dict.here}
        </Link>
        . {dict.closingMiddle}{" "}
        {hrHead && hrHead.email ? (
          <Link
            className="underline hover:no-underline"
            href={`mailto:${hrHead.email}`}>
            {dict.hrLabel}
          </Link>
        ) : (
          dict.hrLabel
        )}
        .
      </P>
    </div>
  )
}
