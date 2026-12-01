import type { ReactNode } from "react"

import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"

import { FAQSection } from "./FAQSection"
import { Profile } from "./Profile"
import { RecruitmentDescription } from "./RecruitmentDescription"
import { Testimonial } from "./Testimonial"

export async function PGRecruitment({
  desktopApply,
  mobileApply
}: {
  desktopApply: ReactNode
  mobileApply: ReactNode
}) {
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
      {desktopApply}
      <RecruitmentDescription />
      <Testimonial />
      {mobileApply}
      <FAQSection />
    </>
  )
}
