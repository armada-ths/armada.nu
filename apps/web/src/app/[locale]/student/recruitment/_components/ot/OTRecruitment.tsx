import { P } from "@/app/_components/Paragraph"
import { EditorialFAQ } from "../shared/EditorialFAQ"
import { recruitmentCopy } from "../shared/editorialCopy"
import { RecruitmentMarkdown } from "../shared/RecruitmentMarkdown"
import { otFaqText } from "@/i18n/dictionaries"

import { RecruitmentIntroduction } from "../shared/RecruitmentIntroduction"

import {
  StandardRecruitment,
  type RecruitmentViewProps
} from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"
import { OTRoleTypes } from "./OTRoleTypes"

export function OTRecruitment({ recruitment, locale }: RecruitmentViewProps) {
  const content = recruitment?.pageContent?.content
  const lead = recruitmentCopy(content?.lead, locale)
  const faq = content?.faq
  return (
    <StandardRecruitment
      recruitment={recruitment}
      locale={locale}
      intro={
        <>
          {lead != null ? (
            <RecruitmentMarkdown className="mt-4">{lead}</RecruitmentMarkdown>
          ) : (
            <P className="mt-4">{otFaqText[locale].description}</P>
          )}
          <RecruitmentIntroduction locale={locale} content={content} />
          {faq != null ? (
            <EditorialFAQ items={faq} locale={locale} />
          ) : (
            <FAQSection locale={locale} />
          )}
        </>
      }
      roleIntro={<OTRoleTypes locale={locale} />}
    />
  )
}
