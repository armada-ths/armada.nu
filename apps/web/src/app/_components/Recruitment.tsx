import { RecruitmentRollingBanner } from "@/app/_components/RecruitmentRollingBanner"
import type { Recruitment } from "@/components/shared/hooks/api/useRecruitment"
import { DateTime } from "luxon"

const RECRUITMENT_BANNER_VISIBILITY_WINDOW_DAYS = 7

export function RecruitmentBanner({
  recruitment
}: {
  recruitment: Recruitment | null
}) {
  if (!recruitment) return null

  const now = DateTime.now()
  const start = DateTime.fromISO(recruitment.start_date)
  const end = DateTime.fromISO(recruitment.end_date)
  if (
    start > now ||
    !end.isValid ||
    end <= now ||
    end.diff(now).as("days") >= RECRUITMENT_BANNER_VISIBILITY_WINDOW_DAYS
  ) {
    return null
  }

  return (
    <RecruitmentRollingBanner
      endTime={end.toMillis()}
      initialNow={now.toMillis()}
      recruitmentType={recruitment.recruitmentType ?? undefined}
    />
  )
}
