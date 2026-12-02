import type { RecruitmentEditorial } from "@/components/shared/hooks/api/recruitmentEditorial"
import { P } from "@/app/_components/Paragraph"
import { Page } from "@/components/shared/Page"
import { normalizeLocale } from "@armada/shared/i18n/routing"
import { useLocale, useTranslations } from "next-intl"

import { recruitmentCopy } from "../shared/editorialCopy"
import { RecruitmentMarkdown } from "../shared/RecruitmentMarkdown"

export function RecruitmentDescription({
  content
}: {
  content?: RecruitmentEditorial
}) {
  const t = useTranslations("pgDescriptionText")
  const locale = normalizeLocale(useLocale())
  const heading = recruitmentCopy(content?.heading, locale) ?? t("heading")
  const body = recruitmentCopy(content?.intro, locale)

  return (
    <div className="mt-8 mb-4">
      {heading && <Page.Header className="text-4xl">{heading}</Page.Header>}
      {body != null ? (
        <RecruitmentMarkdown>{body}</RecruitmentMarkdown>
      ) : (
        <>
          <P>{t("intro")}</P>
          <P>{t("groupStructure")}</P>
        </>
      )}
    </div>
  )
}
