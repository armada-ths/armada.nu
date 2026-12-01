import type { Recruitment } from "@/components/shared/hooks/api/useRecruitment"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { recruitmentPageText } from "@/i18n/dictionaries"
import type { Locale } from "@armada/shared/i18n/routing"
import { Sparkles } from "lucide-react"
import type { ReactNode } from "react"

import { RecruitmentApply } from "./RecruitmentApply"
import { RecruitmentEmailSignup } from "./RecruitmentEmailSignup"
import { RecruitmentResults } from "./RecruitmentResults"

export interface RecruitmentViewProps {
  recruitment: Recruitment | null
  locale: Locale
}

export function StandardRecruitment({
  recruitment,
  locale,
  intro,
  roleIntro
}: RecruitmentViewProps & { intro?: ReactNode; roleIntro?: ReactNode }) {
  const dict = recruitmentPageText[locale]

  return (
    <>
      <Alert className="mb-2">
        <Sparkles size={20} />
        <AlertTitle>{dict.alertTitle}</AlertTitle>
        <AlertDescription>{dict.alertBody}</AlertDescription>
      </Alert>
      {intro}
      <RecruitmentApply recruitment={recruitment} placement="middle" />
      <div className="flex-1">
        <RecruitmentResults
          recruitment={recruitment}
          locale={locale}
          roleIntro={roleIntro}
        />
        <RecruitmentEmailSignup recruitment={recruitment} locale={locale} />
      </div>
      <RecruitmentApply recruitment={recruitment} placement="bottom" />
      <RecruitmentApply recruitment={recruitment} placement="sticky_mobile" />
    </>
  )
}
