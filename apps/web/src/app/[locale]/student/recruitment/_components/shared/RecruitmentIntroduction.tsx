import type { RecruitmentEditorial } from "@/components/shared/hooks/api/recruitmentEditorial"
import { PhotoSlideCarousel } from "@/app/_components/PhotoSlideCarousel"
import { recruitmentPageText } from "@/i18n/dictionaries"
import type { Locale } from "@armada/shared/i18n/routing"

import { RecruitmentDescription } from "./RecruitmentDescription"

const constructionPhotos = [
  "/construction_pictures/Armada Construction Weekend-01.jpg",
  "/construction_pictures/Armada Construction Weekend-06.jpg",
  "/construction_pictures/Armada Construction Weekend-07.jpg",
  "/construction_pictures/Armada Construction Weekend-19.jpg",
  "/construction_pictures/Armada Construction Weekend-32.jpg",
  "/construction_pictures/Armada Construction Weekend-33.JPG"
]

export function RecruitmentIntroduction({
  locale,
  content
}: {
  locale: Locale
  content?: RecruitmentEditorial
}) {
  const altText = recruitmentPageText[locale].title

  return (
    <>
      <PhotoSlideCarousel
        photoSrc={constructionPhotos.map(source => ({ source, altText }))}
      />
      <RecruitmentDescription content={content} />
    </>
  )
}
