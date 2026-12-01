import { P } from "@/app/_components/Paragraph"
import { otFaqText } from "@/i18n/dictionaries"

import { RecruitmentIntroduction } from "../shared/RecruitmentIntroduction"

import {
  StandardRecruitment,
  type RecruitmentViewProps
} from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"
import { OTRoleTypes } from "./OTRoleTypes"

export function OTRecruitment({ recruitment, locale }: RecruitmentViewProps) {
  return (
    <StandardRecruitment
      recruitment={recruitment}
      locale={locale}
      intro={
        <>
          <P className="mt-4">{otFaqText[locale].description}</P>
          <RecruitmentIntroduction locale={locale} />
          <FAQSection locale={locale} />
        </>
      }
      roleIntro={<OTRoleTypes locale={locale} />}
    />
  )
}
