import { P } from "@/app/_components/Paragraph"
import { useTranslations } from "next-intl"

import { RecruitmentResults } from "../shared/RecruitmentResults"
import type { RecruitmentViewProps } from "../shared/StandardRecruitment"

export function PGRecruitmentRoles(props: RecruitmentViewProps) {
  const t = useTranslations("pgRecruitmentRoles")

  return (
    <RecruitmentResults
      {...props}
      roleIntro={<P>{t("areasIntro")}</P>}
      groupDescriptions={
        props.recruitment?.pageContent
          ? undefined
          : new Map([
              ["Business Relations & Events", t("businessRelationsAndEvents")],
              ["Fair & Logistics", t("fairAndLogistics")],
              ["Marketing & Communications", t("marketingAndCommunications")]
            ])
      }
    />
  )
}
