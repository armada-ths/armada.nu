import { LocalizedText } from "@/i18n/text"
import { P } from "@/app/_components/Paragraph"
import type { Person } from "@/components/shared/hooks/api/useOrganization"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Link } from "@armada/shared/i18n/navigation"

import { fillRecruitmentEmail } from "../shared/editorialCopy"
import { RecruitmentMarkdown } from "../shared/RecruitmentMarkdown"

export function Profile({
  profile,
  role,
  body
}: {
  profile: Pick<Person, "name" | "email"> & { picture?: string | null }
  role?: string
  body?: string | null
}) {
  const firstName = profile.name.trim().split(/\s+/)[0] ?? ""
  const heading = role || <LocalizedText id="projectManagerArmada" />
  const intro = body?.replaceAll("{{pmFirstName}}", () =>
    firstName.replace(/[\\`*_{}[\]<>]/g, "\\$&")
  )
  const copy =
    intro != null ? (
      <RecruitmentMarkdown>
        {fillRecruitmentEmail(intro, "pmEmail", profile.email)}
      </RecruitmentMarkdown>
    ) : (
      <>
        <LocalizedText id="hiMyNameIs" />
        {firstName} <LocalizedText id="andImTheProjectManagerForArmada" />{" "}
        {profile.email ? (
          <Link
            className="underline hover:no-underline"
            href={`mailto:${profile.email}`}>
            <LocalizedText id="contactMe" />
          </Link>
        ) : (
          <LocalizedText id="contactMe" />
        )}{" "}
        <LocalizedText id="andWellGrabACoffee" />
      </>
    )
  return (
    <Card className="bg-melon grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-4 p-6 sm:items-start sm:gap-x-6 sm:gap-y-0">
      <Avatar className="size-22 shrink-0 sm:row-span-2 sm:size-48">
        <AvatarImage
          src={profile.picture ?? undefined}
          alt={profile.name}
          className="object-cover"
        />
      </Avatar>
      <div className="min-w-0 sm:my-2">
        <p className="font-semibold">{profile.name}</p>
        <p className="text-sm opacity-80">{heading}</p>
      </div>
      <div className="col-span-2 min-w-0 text-sm sm:col-span-1 sm:col-start-2 sm:text-base">
        {intro != null ? copy : <P>{copy}</P>}
      </div>
    </Card>
  )
}
