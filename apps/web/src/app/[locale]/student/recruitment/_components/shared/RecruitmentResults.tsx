import { P } from "@/app/_components/Paragraph"
import { Page } from "@/components/shared/Page"
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { recruitmentPageText } from "@/i18n/dictionaries"
import { localizedText } from "@armada/shared/i18n/routing"
import { DateTime } from "luxon"
import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"

import { EmailListSignup } from "./EmailListSignup"
import { RecruitmentRoles } from "./RecruitmentRoles"
import type { RecruitmentViewProps } from "./StandardRecruitment"

export function RecruitmentResults({
  recruitment,
  locale,
  roleIntro
}: RecruitmentViewProps & { roleIntro?: ReactNode }) {
  const dict = recruitmentPageText[locale]
  const groupEntries = Object.entries(recruitment?.groups ?? {}).sort(
    ([a], [b]) => b.localeCompare(a)
  )
  const hasAvailableRoles = groupEntries.some(([, group]) => group.length > 0)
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
    <div className="flex-1">
      {(!isProjectGroup || hasAvailableRoles) && (
        <Page.Header
          tier="secondary"
          className="text-melon mt-14 text-4xl md:mt-10">
          {dict.availableRoles}
        </Page.Header>
      )}
      {hasAvailableRoles && (
        <>
          {roleIntro}
          <RecruitmentRoles>
            {groupEntries.map(([name, group], index) => (
              <div key={index} className={index === 0 ? "mt-3" : "mt-6"}>
                <Page.Header tier="secondary">
                  {localizedText(
                    locale,
                    name,
                    recruitment?.groupNamesSv?.[name]
                  )}
                </Page.Header>
                {group.map(role => (
                  <AccordionItem
                    key={`${name}-${role.name}`}
                    value={`${name}::${role.name}`}
                    className="mt-3">
                    <AccordionTrigger>
                      {localizedText(locale, role.name, role.nameSv)}
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none pt-2">
                      <ReactMarkdown
                        components={{
                          p: props => (
                            <P className="leading-7">{props.children}</P>
                          ),
                          ul: props => (
                            <ul className="list-disc space-y-1 pl-5">
                              {props.children}
                            </ul>
                          ),
                          ol: props => (
                            <ol className="list-decimal space-y-1 pl-5">
                              {props.children}
                            </ol>
                          ),
                          li: props => (
                            <li className="leading-7">{props.children}</li>
                          ),
                          strong: props => (
                            <strong className="font-bold">
                              {props.children}
                            </strong>
                          ),
                          em: props => (
                            <em className="italic">{props.children}</em>
                          ),
                          h1: props => (
                            <h1 className="mt-4 mb-2 text-lg font-bold">
                              {props.children}
                            </h1>
                          ),
                          h2: props => (
                            <h2 className="mt-4 mb-2 text-lg font-bold">
                              {props.children}
                            </h2>
                          ),
                          h3: props => (
                            <h3 className="mt-3 mb-2 text-base font-bold">
                              {props.children}
                            </h3>
                          )
                        }}>
                        {localizedText(
                          locale,
                          role.description,
                          role.descriptionSv
                        )}
                      </ReactMarkdown>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            ))}
          </RecruitmentRoles>
        </>
      )}
      <div className="mt-6">
        <EmailListSignup {...emailSignupCopy} />
      </div>
    </div>
  )
}
