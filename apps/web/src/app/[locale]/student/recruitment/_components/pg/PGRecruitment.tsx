import { fetchOrganization } from "@/components/shared/hooks/api/useOrganization"

import { FAQSection } from "./FAQSection"
import { Profile } from "./Profile"
import { RecruitmentDescription } from "./RecruitmentDescription"
import { Testimonial } from "./Testimonial"

export async function PGRecruitment() {
  const organization = await fetchOrganization()
  const projectManager = organization
    .find(group => group.name === "Project Manager")
    ?.people.find(
      person =>
        person.rank?.trim().toLowerCase() === "project manager" ||
        person.role.trim().toLowerCase() === "project manager"
    )

  return (
    <>
      <RecruitmentDescription />
      <div className="mt-8">
        <Testimonial />
      </div>
      {projectManager && (
        <div className="mt-8">
          <Profile profile={projectManager} />
        </div>
      )}
      <FAQSection />
    </>
  )
}
