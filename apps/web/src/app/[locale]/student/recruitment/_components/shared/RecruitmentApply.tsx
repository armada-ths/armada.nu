import type { Recruitment } from "@/components/shared/hooks/api/useRecruitment"

import { ApplyButton } from "./ApplyButton"

export function RecruitmentApply({
  recruitment,
  placement
}: {
  recruitment: Recruitment | null
  placement: "middle" | "bottom" | "sticky_mobile"
}) {
  if (!recruitment) return null

  const mobile = placement === "sticky_mobile"

  return (
    <div
      className={
        mobile
          ? "sticky bottom-8 z-20 mt-12 w-full sm:hidden"
          : "mt-14 hidden w-full sm:block"
      }>
      <ApplyButton
        href={recruitment.link}
        size="lg"
        variant={mobile ? "noShadow" : undefined}
        className="bg-grapefruit text-snow h-auto min-h-11 w-full px-4 py-2 text-center whitespace-normal"
        mobile={mobile}
        startDate={recruitment.start_date}
        endDate={recruitment.end_date}
        tracking={{
          eventName: "recruitment_apply_click",
          eventData: { location: "recruitment_" + placement }
        }}
      />
    </div>
  )
}
