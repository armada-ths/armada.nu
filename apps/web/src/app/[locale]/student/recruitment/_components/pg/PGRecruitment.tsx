import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"
import { localizedText } from "@armada/shared/i18n/routing"

import { EditorialFAQ } from "../shared/EditorialFAQ"
import { recruitmentCopy } from "../shared/editorialCopy"

import { RecruitmentApply } from "../shared/RecruitmentApply"
import { RecruitmentEmailSignup } from "../shared/RecruitmentEmailSignup"
import type { RecruitmentViewProps } from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"
import { PGRecruitmentRoles } from "./PGRecruitmentRoles"
import { Profile } from "./Profile"
import { RecruitmentDescription } from "./RecruitmentDescription"
import { Testimonial } from "./Testimonial"

async function fetchLegacyProjectManager() {
  const organization = await fetchOrganization()
  const managers = organization
    .filter(group => group.name.toLowerCase().includes("project manager"))
    .flatMap(group => group.people)
  return (
    managers.find(person =>
      /^project manager(?:\s*[-–—]\s*project manager)?$/i.test(
        person.role.trim()
      )
    ) ??
    managers.find(
      person => person.rank?.trim().toLowerCase() === "project manager"
    )
  )
}

export async function PGRecruitment({
  recruitment,
  locale
}: RecruitmentViewProps) {
  const page = recruitment?.pageContent
  const content = page?.content
  const card = content?.pm
  const editorialProfile = page?.pmProfile
  const profile =
    editorialProfile ??
    (!card && !page?.pmProfileId
      ? await fetchLegacyProjectManager()
      : undefined)
  const name = card?.name?.trim() || profile?.name
  const role =
    recruitmentCopy(card?.role, locale)?.trim() ||
    (editorialProfile &&
      localizedText(locale, editorialProfile.role, editorialProfile.roleSv))
  const faq = content?.faq

  return (
    <>
      {name && (
        <Profile
          profile={{
            name,
            email: profile?.email ?? null,
            picture: page?.pmImageUrl || profile?.picture
          }}
          role={role}
          body={recruitmentCopy(card?.body, locale)}
        />
      )}
      <RecruitmentApply recruitment={recruitment} placement="middle" />
      <RecruitmentDescription content={content} />
      <div className="mb-10 empty:hidden">
        <PGRecruitmentRoles recruitment={recruitment} locale={locale} />
      </div>
      <Testimonial
        content={content?.testimonial}
        imageUrl={page?.testimonialImageUrl}
        locale={locale}
      />
      {faq != null ? (
        <EditorialFAQ items={faq} locale={locale} />
      ) : (
        <FAQSection />
      )}
      <div className="flex-1">
        <RecruitmentEmailSignup recruitment={recruitment} locale={locale} />
      </div>
      <RecruitmentApply recruitment={recruitment} placement="bottom" />
      <RecruitmentApply recruitment={recruitment} placement="sticky_mobile" />
    </>
  )
}
