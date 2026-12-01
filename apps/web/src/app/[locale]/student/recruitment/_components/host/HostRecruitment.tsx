import { PhotoSlideCarousel } from "@/app/_components/PhotoSlideCarousel"
import { recruitmentPageText } from "@/i18n/dictionaries"

import { RecruitmentDescription } from "../shared/RecruitmentDescription"
import {
  StandardRecruitment,
  type RecruitmentViewProps
} from "../shared/StandardRecruitment"
import { FAQSection } from "./FAQSection"

export function HostRecruitment({ recruitment, locale }: RecruitmentViewProps) {
  const dict = recruitmentPageText[locale]
  const promotionalPhotos: { source: string; altText: string }[] = [
    {
      source: "/construction_pictures/Armada Construction Weekend-01.jpg",
      altText: dict.title
    },
    {
      source: "/construction_pictures/Armada Construction Weekend-06.jpg",
      altText: dict.title
    },
    {
      source: "/construction_pictures/Armada Construction Weekend-07.jpg",
      altText: dict.title
    },
    {
      source: "/construction_pictures/Armada Construction Weekend-19.jpg",
      altText: dict.title
    },
    {
      source: "/construction_pictures/Armada Construction Weekend-32.jpg",
      altText: dict.title
    },
    {
      source: "/construction_pictures/Armada Construction Weekend-33.JPG",
      altText: dict.title
    }
  ]

  return (
    <StandardRecruitment
      recruitment={recruitment}
      locale={locale}
      intro={
        <>
          <PhotoSlideCarousel photoSrc={promotionalPhotos} />
          <RecruitmentDescription />
          <FAQSection />
        </>
      }
    />
  )
}
