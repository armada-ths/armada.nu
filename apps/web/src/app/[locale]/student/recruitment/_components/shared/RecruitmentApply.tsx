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
          ? "sticky inset-x-4 bottom-8 z-20 mt-12 flex justify-center sm:hidden"
          : "mt-14 hidden justify-center sm:flex"
      }>
      <ApplyButton
        href={recruitment.link}
        size="lg"
        variant={mobile ? "noShadow" : undefined}
        className={
          mobile
            ? "bg-grapefruit text-snow w-full max-w-[70vw]"
            : "bg-grapefruit text-snow"
        }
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
