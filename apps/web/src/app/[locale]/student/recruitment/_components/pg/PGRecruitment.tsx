import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"

import { RecruitmentApply } from "../shared/RecruitmentApply"
import { RecruitmentEmailSignup } from "../shared/RecruitmentEmailSignup"
import { RecruitmentResults } from "../shared/RecruitmentResults"
import type { RecruitmentViewProps } from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"
import { Profile } from "./Profile"
import { RecruitmentDescription } from "./RecruitmentDescription"
import { Testimonial } from "./Testimonial"

export async function PGRecruitment({
  recruitment,
  locale
}: RecruitmentViewProps) {
  const organization = await fetchOrganization()
  const managers = organization
    .filter(group => group.name.toLowerCase().includes("project manager"))
    .flatMap(group => group.people)
  const projectManager =
    managers.find(person =>
      /^project manager(?:\s*[-–—]\s*project manager)?$/i.test(
        person.role.trim()
      )
    ) ??
    managers.find(
      person => person.rank?.trim().toLowerCase() === "project manager"
    )

  return (
    <>
      {projectManager && <Profile profile={projectManager} />}
      <RecruitmentApply recruitment={recruitment} placement="middle" />
      <RecruitmentDescription />
      <Testimonial />
      <RecruitmentApply recruitment={recruitment} placement="sticky_mobile" />
      <FAQSection />
      <div className="flex-1">
        <RecruitmentResults recruitment={recruitment} locale={locale} />
        <RecruitmentApply recruitment={recruitment} placement="bottom" />
        <RecruitmentEmailSignup recruitment={recruitment} locale={locale} />
      </div>
    </>
  )
}
