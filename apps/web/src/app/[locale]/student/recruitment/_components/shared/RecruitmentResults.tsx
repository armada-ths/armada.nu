import { Page } from "@/components/shared/Page"
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { recruitmentPageText } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"
import { localizedText } from "@armada/shared/i18n/routing"
import type { ReactNode } from "react"

import { recruitmentCopy } from "./editorialCopy"
import { RecruitmentMarkdown } from "./RecruitmentMarkdown"
import { RecruitmentRoles } from "./RecruitmentRoles"
import type { RecruitmentViewProps } from "./StandardRecruitment"

export function RecruitmentResults({
  recruitment,
  locale,
  roleIntro,
  groupDescriptions
}: RecruitmentViewProps & {
  roleIntro?: ReactNode
  groupDescriptions?: ReadonlyMap<string, string>
}) {
  const dict = recruitmentPageText[locale]
  const groupEntries = Object.entries(recruitment?.groups ?? {}).sort(
    ([a], [b]) => b.localeCompare(a)
  )
  const hasAvailableRoles = groupEntries.some(([, group]) => group.length > 0)
  const isProjectGroup = recruitment?.recruitmentType === "pg"
  const rolesIntro = recruitmentCopy(
    recruitment?.pageContent?.content.rolesIntro,
    locale
  )
  return (
    <>
      {(!isProjectGroup || hasAvailableRoles) && (
        <Page.Header
          tier="secondary"
          className={cn(
            "text-melon text-4xl",
            isProjectGroup ? "mt-5 md:mt-4" : "mt-14 md:mt-10"
          )}>
          {dict.availableRoles}
        </Page.Header>
      )}
      {hasAvailableRoles && (
        <>
          {rolesIntro != null ? (
            <RecruitmentMarkdown>{rolesIntro}</RecruitmentMarkdown>
          ) : (
            roleIntro
          )}
          <RecruitmentRoles>
            {groupEntries.map(([name, group], index) => {
              const editorial = recruitment?.groupDescriptions
              const description =
                editorial && Object.hasOwn(editorial, name)
                  ? recruitmentCopy(editorial[name], locale)
                  : groupDescriptions?.get(name)

              return (
                <div key={name} className={index === 0 ? "mt-3" : "mt-6"}>
                  <Page.Header tier="secondary" className="text-melon">
                    {localizedText(
                      locale,
                      name,
                      recruitment?.groupNamesSv?.[name]
                    )}
                  </Page.Header>
                  {description && (
                    <RecruitmentMarkdown>{description}</RecruitmentMarkdown>
                  )}
                  {group.map(role => (
                    <AccordionItem
                      key={`${name}-${role.name}`}
                      value={`${name}::${role.name}`}
                      className="mt-3">
                      <AccordionTrigger>
                        {localizedText(locale, role.name, role.nameSv)}
                      </AccordionTrigger>
                      <AccordionContent>
                        <RecruitmentMarkdown className="pt-2">
                          {localizedText(
                            locale,
                            role.description,
                            role.descriptionSv
                          )}
                        </RecruitmentMarkdown>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </div>
              )
            })}
          </RecruitmentRoles>
        </>
      )}
    </>
  )
}
