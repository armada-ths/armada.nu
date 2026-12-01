import { HostRecruitment } from "./_components/host/HostRecruitment"
import { OTRoleTypes } from "./_components/ot/OTRoleTypes"
import { PGRecruitment } from "./_components/pg/PGRecruitment"
import { RecruitmentDescription } from "./_components/shared/RecruitmentDescription"
import { RecruitmentRoles } from "./_components/shared/RecruitmentRoles"
import { pageMetadata } from "@/i18n/metadata"
import { localeAlternates } from "@/i18n/metadata"
import { localizedText } from "@armada/shared/i18n/routing"
import { cn } from "@/lib/utils"
import { P } from "@/app/_components/Paragraph"
import { RecruitmentBanner } from "@/app/_components/Recruitment"
import { ApplyButton } from "@/app/[locale]/student/recruitment/_components/shared/ApplyButton"
import { EmailListSignup } from "@/app/[locale]/student/recruitment/_components/shared/EmailListSignup"
import { ComingSoonPage } from "@/components/shared/ComingSoonPage"
import { feature } from "@/components/shared/feature"
import { fetchRecruitment } from "@/components/shared/hooks/api/useRecruitment"
import { Page } from "@/components/shared/Page"
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { translations } from "@/i18n/dictionaries"
import { getRequestLocale } from "@/lib/i18n-server"
import { Sparkles } from "lucide-react"
import { DateTime } from "luxon"
import { Metadata } from "next"
import ReactMarkdown from "react-markdown"

import { recruitmentPageText } from "@/i18n/dictionaries"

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
  const dict = recruitmentPageText[locale]
  const showRecruitment = await feature("STUDENT_RECRUITMENT_PAGE")
  if (!showRecruitment) {
    return <ComingSoonPage title={translations[locale].recruitment} />
  }

  const data = await fetchRecruitment({
    next: {
      revalidate: 86400
    }
  })

  const isHost = data?.recruitmentType === "host"
  const isOT = data?.recruitmentType === "ot"
  const isPG = data?.recruitmentType === "pg"
  const showBanner = isHost || !data?.recruitmentType
  const groupEntries = Object.entries(data?.groups ?? {})
  if (!isOT) {
    groupEntries.sort(([a], [b]) => b.localeCompare(a))
  }
  const hasAvailableRoles = groupEntries.some(([, group]) => group.length > 0)
  const now = DateTime.now()
  const recruitmentOpen =
    data != null &&
    DateTime.fromISO(data.start_date) <= now &&
    DateTime.fromISO(data.end_date) >= now
  const recruitmentName =
    localizedText(locale, data?.name, data?.nameSv) || dict.title

  const emailSignupCopy =
    !isPG && !hasAvailableRoles
      ? {
          title: dict.signupNoRolesTitle,
          description: dict.signupNoRolesBody
        }
      : recruitmentOpen
        ? {
            title: dict.signupOpenTitle,
            description: isPG ? dict.signupOpenPgBody : dict.signupOpenBody
          }
        : {
            title: dict.signupClosedTitle,
            description: isPG ? dict.signupNoRolesBody : dict.signupClosedBody
          }

  const desktopApply = (
    <div
      className={cn(
        "hidden justify-center sm:flex",
        isPG && "mt-8",
        isOT && "mt-10",
        !isPG && !isOT && "mt-14"
      )}>
      {data ? (
        <ApplyButton
          href={data.link}
          size="lg"
          className="bg-grapefruit text-snow"
          startDate={data.start_date}
          endDate={data.end_date}
          tracking={{
            eventName: "recruitment_apply_click",
            eventData: { location: "recruitment_middle" }
          }}
        />
      ) : null}
    </div>
  )
  const mobileApply = (
    <div className="sticky inset-x-4 bottom-8 z-20 mt-12 flex justify-center sm:hidden">
      {data ? (
        <ApplyButton
          href={data.link}
          variant="noShadow"
          size="lg"
          className="bg-grapefruit text-snow w-full max-w-[70vw]"
          mobile
          startDate={data.start_date}
          endDate={data.end_date}
          tracking={{
            eventName: "recruitment_apply_click",
            eventData: { location: "recruitment_sticky_mobile" }
          }}
        />
      ) : null}
    </div>
  )

  if (isPG) {
    return (
      <Page.Background withIndents>
        <Page.Boundary style={{ maxWidth: 750 }}>
          <Page.Header>{recruitmentName}</Page.Header>
          <div className="mt-8 mb-32 flex flex-1 flex-col">
            <PGRecruitment
              desktopApply={desktopApply}
              mobileApply={mobileApply}
            />
            <div className="mt-6">
              <EmailListSignup {...emailSignupCopy} />
            </div>
          </div>
        </Page.Boundary>
      </Page.Background>
    )
  }

  return (
    <>
      {showBanner && <div className="h-20" />}
      {showBanner && <RecruitmentBanner />}
      <Page.Background withIndents avoidHeader={showBanner}>
        <Page.Boundary {...(isOT ? { style: { maxWidth: 750 } } : {})}>
          <Page.Header>{recruitmentName}</Page.Header>
          <div className="mt-8 mb-20 flex flex-1 flex-col">
            <Alert className={isOT ? "mb-4" : "mb-2"}>
              {!isOT && <Sparkles size={20} />}
              <AlertTitle>{dict.alertTitle}</AlertTitle>
              <AlertDescription>{dict.alertBody}</AlertDescription>
            </Alert>
            {isHost && <HostRecruitment />}
            {isOT && <RecruitmentDescription variant="ot" />}
            {desktopApply}
            <div className="flex-1">
              <Page.Header
                tier="secondary"
                className={cn(
                  "text-melon text-4xl",
                  isOT ? "mt-10" : "mt-14 md:mt-10"
                )}>
                {dict.availableRoles}
              </Page.Header>
              {hasAvailableRoles ? (
                <div>
                  {isOT && <OTRoleTypes locale={locale} />}
                  <RecruitmentRoles>
                    {groupEntries.map(([name, group], index) => (
                      <div
                        key={index}
                        className={index === 0 && !isOT ? "mt-3" : "mt-6"}>
                        <Page.Header tier="secondary">
                          {localizedText(
                            locale,
                            name,
                            data?.groupNamesSv?.[name]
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
                                    <P className="leading-7">
                                      {props.children}
                                    </P>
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
                                    <li className="leading-7">
                                      {props.children}
                                    </li>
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
                </div>
              ) : null}
              <div className="mt-6">
                <EmailListSignup {...emailSignupCopy} />
              </div>
            </div>
            <div className="mt-14 hidden justify-center sm:flex">
              {data ? (
                <ApplyButton
                  href={data.link}
                  size="lg"
                  className="bg-grapefruit text-snow"
                  startDate={data.start_date}
                  endDate={data.end_date}
                  tracking={{
                    eventName: "recruitment_apply_click",
                    eventData: { location: "recruitment_bottom" }
                  }}
                />
              ) : null}
            </div>
            {mobileApply}
          </div>
        </Page.Boundary>
      </Page.Background>
    </>
  )
}
