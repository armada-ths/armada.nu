import { RecruitmentIntroduction } from "../shared/RecruitmentIntroduction"
import {
  StandardRecruitment,
  type RecruitmentViewProps
} from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"

export function HostRecruitment({ recruitment, locale }: RecruitmentViewProps) {
  return (
    <StandardRecruitment
      recruitment={recruitment}
      locale={locale}
      intro={
        <>
          <RecruitmentIntroduction locale={locale} />
          <FAQSection />
        </>
      }
    />
  )
}
