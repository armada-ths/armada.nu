import { localeAlternates } from "@/i18n/metadata"
import { getTranslations } from "@armada/shared/i18n/server"
import { Countdown, CountdownCard } from "@/app/_components/Countdown"
import GoldExhibitors from "@/app/_components/GoldExhibitors"
import { P } from "@/app/_components/Paragraph"
import { RecruitmentBanner } from "@/app/_components/Recruitment"
import RollingBannerSilver from "@/app/_components/RollingBannerSilver"
import Sponsors from "@/app/_components/Sponsors"
import { Hero1 } from "@/components/hero7"
import { HighlightCard } from "@/components/highlight-card"
import { getExhibitorPlacement } from "@/components/map/maps"
import { features } from "@/components/shared/feature"
import { fetchBlogPosts } from "@/components/shared/hooks/api/useBlogPosts"
import {
  fetchDates,
  isExhibitorSignupOpen
} from "@/components/shared/hooks/api/useDates"
import { fetchEvents } from "@/components/shared/hooks/api/useEvents"
import { fetchExhibitors } from "@/components/shared/hooks/api/useExhibitors"
import { fetchHighlightCards } from "@/components/shared/hooks/api/useHighlightCards"
import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"
import { fetchRecruitment } from "@/components/shared/hooks/api/useRecruitment"
import { fetchTimelineEntries } from "@/components/shared/hooks/api/useTimelineEntries"
import { NavigationMenu } from "@/components/shared/NavigationMenu"
import { Page } from "@/components/shared/Page"
import { TrackedLink } from "@/components/shared/TrackedLink"
import { VisitorNumberBar } from "@/components/shared/VisitorNumberBar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { pageTranslations, translations } from "@/i18n/dictionaries"
import { localizedText } from "@armada/shared/i18n/routing"
import { getRequestLocale } from "@/lib/i18n-server"
import { DateTime } from "luxon"
import Image from "next/image"
import { Link } from "@armada/shared/i18n/navigation"

import { getUpcomingEvents } from "./student/events/_data/events"

export async function generateMetadata() {
  return localeAlternates("/")
}

export default async function HomePage() {
  const [staticT, locale, flags, dates, highlightCards, recruitment] =
    await Promise.all([
      getTranslations("Static"),
      getRequestLocale(),
      features(),
      fetchDates().catch(() => null),
      fetchHighlightCards(),
      fetchRecruitment().catch(() => null)
    ])
  const pageDict = pageTranslations[locale].home
  const sharedDict = translations[locale]

  const now = DateTime.now()
  const isBeforeOrDuringFair =
    dates?.fair.days.some(
      day =>
        now <= DateTime.fromISO(day, { zone: "Europe/Stockholm" }).endOf("day")
    ) ?? false
  const recruitmentOpen =
    flags.STUDENT_RECRUITMENT_PAGE &&
    recruitment != null &&
    DateTime.fromISO(recruitment.start_date) <= now &&
    DateTime.fromISO(recruitment.end_date) >= now

  const [exhibitors, events, posts, organization, timelineEntries] =
    await Promise.all([
      flags.EXHIBITOR_PAGE || (flags.MAP_PAGE && isBeforeOrDuringFair)
        ? fetchExhibitors().catch(() => [])
        : [],
      flags.EVENT_PAGE ? fetchEvents().catch(() => []) : [],
      flags.ARMADA_BLOG_PAGE ? fetchBlogPosts().catch(() => []) : [],
      flags.ABOUT_TEAM_PAGE ? fetchOrganization().catch(() => []) : [],
      flags.ARMADA_TIMELINE_PAGE ? fetchTimelineEntries().catch(() => []) : []
    ])

  const sponsorExhibitors = flags.EXHIBITOR_PAGE ? exhibitors : []
  const goldExhibitors = sponsorExhibitors.filter(
    exhibitor => exhibitor.tier === "Gold"
  )
  const silverLogos = sponsorExhibitors
    .filter(exhibitor => exhibitor.tier === "Silver")
    .flatMap(exhibitor => {
      const logo = exhibitor.logoThumbnail ?? exhibitor.logoFreesize
      return logo ? [logo] : []
    })

  const exhibitorSignupEnabled = isExhibitorSignupOpen(dates)
  const signupUrl = exhibitorSignupEnabled
    ? "https://app.eventro.se/register/armada"
    : "/exhibitor/signup"
  const highlightCard = highlightCards.length > 0 ? highlightCards[0] : null

  const recruitmentButton = {
    text: sharedDict.joinArmada,
    url: "/student/recruitment",
    eventName: "student_signup_click"
  }
  const exhibitorsButton = {
    text: staticT("exploreExhibitors"),
    url: "/student/exhibitors",
    eventName: "student_exhibitors_click"
  }
  const eventsButton = {
    text: staticT("browseOurEvents"),
    url: "/student/events",
    eventName: "student_events_click"
  }
  const blogButton = {
    text: staticT("readOurBlog"),
    url: "/blog",
    eventName: "blog_click"
  }
  const teamButton = {
    text: staticT("meetTheTeam"),
    url: "/about/team",
    eventName: "team_click"
  }

  const [firstStudentButton, secondStudentButton] = recruitmentOpen
    ? [recruitmentButton, teamButton]
    : [eventsButton, blogButton]
  const studentButtons = flags.EXHIBITOR_PAGE
    ? { primary: exhibitorsButton, secondary: firstStudentButton }
    : { primary: firstStudentButton, secondary: secondStudentButton }

  const hasSignupDates =
    dates != null &&
    [dates.ir.start, dates.ir.end, dates.fr.start, dates.fr.end].every(
      day => DateTime.fromISO(day).isValid
    )
  const hasExhibitorTimeline =
    dates != null &&
    hasSignupDates &&
    dates.fair.days.length >= 2 &&
    [
      dates.ir.acceptance,
      dates.events.start,
      ...dates.fair.days.slice(0, 2)
    ].every(day => DateTime.fromISO(day).isValid)
  // Candidates are listed in priority order, with individual posts last.
  const [primaryHeroButton, secondaryHeroButton] = [
    recruitmentOpen && recruitmentButton,
    flags.EXHIBITOR_PAGE &&
      isBeforeOrDuringFair &&
      exhibitors.length > 0 &&
      exhibitorsButton,
    flags.EVENT_PAGE &&
      getUpcomingEvents(events, Math.floor(now.toSeconds())).length > 0 &&
      eventsButton,
    flags.ARMADA_BLOG_PAGE && posts.length > 0 && blogButton,
    flags.MAP_PAGE &&
      isBeforeOrDuringFair &&
      exhibitors.some(getExhibitorPlacement) && {
        text: sharedDict.map,
        url: "/student/map",
        eventName: "student_map_click"
      },
    flags.ABOUT_TEAM_PAGE &&
      organization.some(group => group.people.length > 0) &&
      teamButton,
    flags.ABOUT_PAGE && {
      text: sharedDict.aboutArmada,
      url: "/about",
      eventName: "about_click"
    },
    flags.AT_FAIR_PAGE && {
      text: sharedDict.atTheFair,
      url: "/student/at-the-fair",
      eventName: "student_at_fair_click"
    },
    flags.ARMADA_TIMELINE_PAGE &&
      timelineEntries.length > 0 && {
        text: staticT("theHistoryOfArmada"),
        url: "/about/history",
        eventName: "history_click"
      },
    flags.EXHIBITOR_MAIN_PAGE && {
      text: sharedDict.whyArmada,
      url: "/exhibitor",
      eventName: "exhibitor_main_click"
    },
    flags.EXHIBITOR_SIGNUP_PAGE &&
      hasSignupDates && {
        text: sharedDict.registration,
        url: "/exhibitor/signup",
        eventName: "exhibitor_signup_click"
      },
    flags.EXHIBITOR_PACKAGES && {
      text: sharedDict.kits,
      url: "/exhibitor/packages",
      eventName: "exhibitor_packages_click"
    },
    flags.EXHIBITOR_EVENTS && {
      text: staticT("exhibitorEvents"),
      url: "/exhibitor/events",
      eventName: "exhibitor_events_click"
    },
    flags.EXHIBITOR_TIMELINE_PAGE &&
      hasExhibitorTimeline && {
        text: sharedDict.timeline,
        url: "/exhibitor/timeline",
        eventName: "exhibitor_timeline_click"
      },
    ...posts
      .toSorted((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .map(post => ({
        text: localizedText(locale, post.title, post.titleSv),
        url: `/blog/${post.id}`,
        eventName: "blog_post_click"
      }))
  ]
    .filter(button => button !== false)
    .slice(0, 2)
    .map(({ text, url, eventName }, index) => ({
      text,
      url,
      tracking: {
        eventName,
        eventData: { location: index === 0 ? "hero_primary" : "hero_secondary" }
      }
    }))

  return (
    <>
      <NavigationMenu />
      <Page.Background>
        <RecruitmentBanner recruitment={recruitment} />
        <Page.Boundary>
          <Hero1
            heading={pageDict.heroHeading}
            description={pageDict.heroDescription}
            sideContent={
              highlightCard ? (
                <HighlightCard
                  title={localizedText(
                    locale,
                    highlightCard.title,
                    highlightCard.titleSv
                  )}
                  subtitle={localizedText(
                    locale,
                    highlightCard.subtitle,
                    highlightCard.subtitleSv
                  )}
                  description={localizedText(
                    locale,
                    highlightCard.description,
                    highlightCard.descriptionSv
                  )}
                  brand={
                    <Image
                      src="/oldlogo.svg"
                      alt="Armada"
                      width={88}
                      height={32}
                      className="h-8 w-auto"
                    />
                  }
                  ctaText={
                    localizedText(
                      locale,
                      highlightCard.linkText,
                      highlightCard.linkTextSv
                    ) ?? undefined
                  }
                  ctaUrl={highlightCard.linkUrl}
                  ctaTracking={
                    highlightCard.linkUrl && highlightCard.ctaEventName
                      ? {
                          eventName: highlightCard.ctaEventName,
                          eventData: { location: "highlight_card" }
                        }
                      : undefined
                  }
                />
              ) : dates?.fair.days && dates.fair.days.length > 0 ? (
                <CountdownCard
                  fairDays={dates.fair.days}
                  openingHours={dates.fair.openingHours}
                  labels={pageDict.countdownLabels}
                />
              ) : undefined
            }
            bottomContent={
              highlightCard &&
              dates?.fair.days &&
              dates.fair.days.length > 0 ? (
                <Countdown
                  fairDays={dates.fair.days}
                  openingHours={dates.fair.openingHours}
                  labels={pageDict.countdownLabels}
                />
              ) : undefined
            }
            buttons={{
              primary: primaryHeroButton,
              secondary: secondaryHeroButton
            }}
          />
        </Page.Boundary>
        <Page.Boundary className="pt-12 pb-6">
          {/* Time and place */}
          {/* <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:pl-4 relative overflow-visible">
            {today < fair_end ? (
              <div className="w-full flex-1 rounded pb-2 text-2xl font-medium mt-2 md:mt-0 overflow-visible">
                <CountdownTimer targetDate={new Date(`${dates.fair.days[0]}T10:00:00+01:00`)} />
              </div>
            ) : (
              <div className="mt-2 md:mt-0 sm:w-[40vw] flex-1">
                <h1 className=" text-4xl font-bebas-bold font-bold text-center text-licorice rounded-md">
                  ARMADA 2025 HAS ENDED
                </h1>
                <h2 className="text-melon">
                  Thank You to All Our Partners and Participants!
                </h2>
                <P>
                  Armada 2025 was a huge success because of your energy, innovation, and commitment.
                  We're grateful to every company and student who made this fair possible and memorable.
                  Together, we're shaping the future of talent and industry!
                  See you next year - let's keep building!
                </P>
              </div>
            )}
          </div> */}
          <section className="relative right-1/2 left-1/2 mx-[-50vw] mt-5 w-screen max-w-none overflow-y-visible">
            <VisitorNumberBar labels={pageDict.visitorLabels} />
          </section>

          <div className="flex flex-col py-2 md:flex-row">
            {/* <div className="justify-center">
              <div className="md:mt-10 flex gap-2 text-melon">
                <p className="text-5xl font-bebas-neue justify-center">
                  VENUES
                </p>
                <MapPin className="mt-2 size-7" />
              </div>
              <div className="mt-4 md:mt-10 text-left mix-blend-normal">
                <h2 className="text-melon text-3xl font-bebas-neue">Nymble</h2>
                <p className="text-2xl">
                  Drottning Kristinas väg 15-19, 114 28 Stockholm
                </p>
              </div>
              <div className="mb-4 mt-4 md:mt-10 text-left mix-blend-normal">
                <h2 className="text-melon text-3xl font-bebas-neue">KTH Innovation</h2>
                <p className="text-2xl">
                  Teknikringen 1, 114 28 Stockholm
                </p>
              </div>
            </div> */}

            {/* <MapWrapper /> */}
          </div>
          {goldExhibitors.length > 0 && (
            <GoldExhibitors exhibitors={goldExhibitors} />
          )}
          {silverLogos.length > 0 && (
            <RollingBannerSilver logos={silverLogos} />
          )}

          {/* About section */}
          <Page.Header className="mt-8">{pageDict.aboutHeading}</Page.Header>
          <P className="mt-4">
            {pageDict.aboutBody}{" "}
            <Link
              className="underline hover:no-underline"
              href={`https://thskth.se/${locale}/`}>
              {pageDict.thsLinkLabel}
            </Link>
            {pageDict.aboutSuffix}
          </P>

          {/* <div className="flex w-full justify-center">
            <OrganisationMembersGraphic />
          </div> */}

          {/* Why Armada */}
          <Page.Header tier="secondary" className="text-melon mt-4 font-medium">
            {pageDict.newStudentsHeading}
          </Page.Header>
          <P>{pageDict.newStudentsBody}</P>

          {/* Links */}
          <div className="my-6 grid justify-items-center gap-6 text-center lg:grid-cols-2 lg:items-stretch lg:gap-8">
            {/* Card 1 */}
            <Card className="bg-melon/90! flex h-full w-full flex-col items-center rounded-md p-6 md:p-8">
              <h2 className="font-bebas-neue text-2xl font-medium md:text-3xl">
                {sharedDict.forExhibitors}
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {exhibitorSignupEnabled ? (
                  <Button asChild className="bg-grapefruit text-snow">
                    <TrackedLink
                      href={signupUrl}
                      tracking={{
                        eventName: "exhibitor_signup_click",
                        eventData: { location: "exhibitor_landing_card" }
                      }}>
                      {pageDict.exhibitorSignup}
                    </TrackedLink>
                  </Button>
                ) : (
                  <Button asChild className="bg-grapefruit text-snow">
                    <Link href={"/exhibitor"}>{sharedDict.whyArmada}</Link>
                  </Button>
                )}
                {flags.EXHIBITOR_PACKAGES && (
                  <Button asChild variant="neutral">
                    <Link href={"/exhibitor/packages"}>{sharedDict.kits}</Link>
                  </Button>
                )}
              </div>
            </Card>

            {/* Card 2 */}
            <Card className="bg-melon/90! flex h-full w-full flex-col items-center rounded-md p-6 md:p-8">
              <h2 className="font-bebas-neue text-2xl font-medium md:text-3xl">
                {sharedDict.forStudents}
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {Object.entries(studentButtons).map(([position, button]) => (
                  <Button
                    key={position}
                    asChild
                    variant={position === "primary" ? "default" : "neutral"}
                    className={
                      position === "primary"
                        ? "bg-grapefruit text-snow"
                        : undefined
                    }>
                    <TrackedLink
                      href={button.url}
                      tracking={{
                        eventName: button.eventName,
                        eventData: {
                          location: "for_students_card",
                          button: position
                        }
                      }}>
                      {button.text}
                    </TrackedLink>
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </Page.Boundary>
        <Sponsors />
      </Page.Background>
    </>
  )
}
