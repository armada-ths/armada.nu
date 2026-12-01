import { recruitmentPageText } from "@/i18n/dictionaries"
import { DateTime } from "luxon"

import { EmailListSignup } from "./EmailListSignup"
import type { RecruitmentViewProps } from "./StandardRecruitment"

export function RecruitmentEmailSignup({
  recruitment,
  locale
}: RecruitmentViewProps) {
  const dict = recruitmentPageText[locale]
  const hasAvailableRoles = Object.values(recruitment?.groups ?? {}).some(
    group => group.length > 0
  )
  const isProjectGroup = recruitment?.recruitmentType === "pg"
  const now = DateTime.now()
  const recruitmentOpen =
    recruitment != null &&
    DateTime.fromISO(recruitment.start_date) <= now &&
    now < DateTime.fromISO(recruitment.end_date)

  const emailSignupCopy =
    !isProjectGroup && !hasAvailableRoles
      ? {
          title: dict.signupNoRolesTitle,
          description: dict.signupNoRolesBody
        }
      : recruitmentOpen
        ? {
            title: dict.signupOpenTitle,
            description: isProjectGroup
              ? dict.signupOpenPgBody
              : dict.signupOpenBody
          }
        : {
            title: dict.signupClosedTitle,
            description: hasAvailableRoles
              ? dict.signupClosedBody
              : dict.signupNoRolesBody
          }

  return (
    <div className="mt-6">
      <EmailListSignup {...emailSignupCopy} />
    </div>
  )
}
