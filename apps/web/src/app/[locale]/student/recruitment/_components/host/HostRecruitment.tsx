import { PhotoSlideCarousel } from "@/app/_components/PhotoSlideCarousel"
import { recruitmentPageText } from "@/i18n/dictionaries"
import { getRequestLocale } from "@/lib/i18n-server"

import { RecruitmentDescription } from "../shared/RecruitmentDescription"
import { FAQSection } from "./FAQSection"

export async function HostRecruitment() {
  const locale = await getRequestLocale()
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
    <>
      <PhotoSlideCarousel photoSrc={promotionalPhotos} />
      <RecruitmentDescription />
      <FAQSection />
    </>
  )
}
