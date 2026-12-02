import type { Person } from "./useOrganization"

export interface RecruitmentCopy {
  en: string | null
  sv: string | null
}

export interface RecruitmentFAQItem {
  id: string
  question: RecruitmentCopy
  answer: RecruitmentCopy
}

export interface RecruitmentPersonContent {
  name: string | null
  role: RecruitmentCopy | null
  body: RecruitmentCopy | null
}

export interface RecruitmentEditorial {
  heading?: RecruitmentCopy
  lead?: RecruitmentCopy
  intro?: RecruitmentCopy
  rolesIntro?: RecruitmentCopy
  pm?: RecruitmentPersonContent
  testimonial?: RecruitmentPersonContent
  faq: RecruitmentFAQItem[] | null
}

export interface RecruitmentPageContent {
  content: RecruitmentEditorial
  pmProfileId?: number | null
  pmProfile?: Omit<Person, "picture"> & { picture: string | null }
  pmImageUrl: string
  testimonialImageUrl: string
}
