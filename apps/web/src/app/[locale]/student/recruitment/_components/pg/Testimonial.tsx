import { LocalizedText } from "@/i18n/text"
import { P } from "@/app/_components/Paragraph"
import type { RecruitmentPersonContent } from "@/components/shared/hooks/api/recruitmentEditorial"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import type { Locale } from "@armada/shared/i18n/routing"
import { QuoteIcon } from "lucide-react"

import { recruitmentCopy } from "../shared/editorialCopy"
import { RecruitmentMarkdown } from "../shared/RecruitmentMarkdown"

export function Testimonial({
  content,
  imageUrl,
  locale
}: {
  content?: RecruitmentPersonContent
  imageUrl?: string
  locale: Locale
}) {
  const name = content ? content.name : "Hampus Hallkvist"
  const picture = content ? imageUrl : "/hampus.jpg"
  const body = recruitmentCopy(content?.body, locale)
  const role = recruitmentCopy(content?.role, locale)

  return (
    <Card className="bg-snow w-full p-6 shadow-none">
      <div>
        <QuoteIcon size={12} className="mb-2 opacity-60" aria-hidden="true" />
        {content ? (
          <RecruitmentMarkdown className="mb-6">
            {body ?? ""}
          </RecruitmentMarkdown>
        ) : (
          <P className="mb-6 text-sm">
            <LocalizedText id="itsImportantForMeToBeAround" />
          </P>
        )}

        <div className="flex justify-end">
          <div className="flex items-center gap-3 text-right">
            <div className="leading-tight">
              <p className="text-sm font-semibold">
                {name}
                {!content && (
                  <span className="opacity-60">
                    {" "}
                    <LocalizedText id="dchapter" />
                  </span>
                )}
              </p>
              <p className="text-xs opacity-70">
                {content ? role : "PG23 & PG24"}
              </p>
            </div>

            {picture && (
              <Avatar className="h-16 w-16 shrink-0">
                <AvatarImage
                  src={picture}
                  alt={name ?? ""}
                  className="object-cover"
                />
              </Avatar>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
