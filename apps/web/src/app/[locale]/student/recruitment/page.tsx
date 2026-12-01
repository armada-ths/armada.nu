import { RecruitmentBanner } from "@/app/_components/Recruitment"
import { ComingSoonPage } from "@/components/shared/ComingSoonPage"
import { feature } from "@/components/shared/feature"
import {
  fetchRecruitment,
  type RecruitmentType
} from "@/components/shared/hooks/api/useRecruitment"
import { Page } from "@/components/shared/Page"
import { recruitmentPageText, translations } from "@/i18n/dictionaries"
import { localeAlternates, pageMetadata } from "@/i18n/metadata"
import { getRequestLocale } from "@/lib/i18n-server"
import { localizedText } from "@armada/shared/i18n/routing"
import type { Metadata } from "next"
import type { ComponentType } from "react"

import { HostRecruitment } from "./_components/host/HostRecruitment"
import { OTRecruitment } from "./_components/ot/OTRecruitment"
import { PGRecruitment } from "./_components/pg/PGRecruitment"
import {
  StandardRecruitment,
  type RecruitmentViewProps
} from "./_components/shared/StandardRecruitment"

const views = {
  host: HostRecruitment,
  ot: OTRecruitment,
  pg: PGRecruitment
} satisfies Record<RecruitmentType, ComponentType<RecruitmentViewProps>>

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const dict = recruitmentPageText[locale]

  return pageMetadata("/student/recruitment", {
    ...(await localeAlternates("/student/recruitment")),
    title: dict.title,
    description: dict.description
  })
}

export default async function RecruitmentPage() {
  const locale = await getRequestLocale()
  if (!(await feature("STUDENT_RECRUITMENT_PAGE"))) {
    return <ComingSoonPage title={translations[locale].recruitment} />
  }

  const recruitment = await fetchRecruitment()
  const View = recruitment?.recruitmentType
    ? views[recruitment.recruitmentType]
    : StandardRecruitment
  const recruitmentName =
    localizedText(locale, recruitment?.name, recruitment?.nameSv) ||
    recruitmentPageText[locale].title

  return (
    <>
      <div className="h-20" />
      <RecruitmentBanner recruitment={recruitment} />
      <Page.Background withIndents avoidHeader>
        <Page.Boundary>
          <Page.Header>{recruitmentName}</Page.Header>
          <div className="mt-8 mb-20 flex flex-1 flex-col">
            <View recruitment={recruitment} locale={locale} />
          </div>
        </Page.Boundary>
      </Page.Background>
    </>
  )
}
