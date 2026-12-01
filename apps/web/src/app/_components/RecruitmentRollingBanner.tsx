"use client"

import type { RecruitmentType } from "@/components/shared/hooks/api/useRecruitment"
import { uiText } from "@/i18n/ui"
import { useLocale } from "@armada/shared/i18n/client"
import { normalizeLocale, type Locale } from "@armada/shared/i18n/routing"
import { useEffect, useState } from "react"

interface RecruitmentRollingBannerProps {
  endTime: number
  initialNow: number
  recruitmentType?: RecruitmentType
}

const SEGMENT_COUNT = 8

function formatTimeLeft(
  msLeft: number,
  locale: Locale,
  type: RecruitmentType | "general"
): string {
  if (msLeft <= 0) {
    return uiText(locale, "recruitmentBannerClosed", { type })
  }

  const totalSeconds = Math.floor(msLeft / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const prefix = uiText(locale, "recruitmentBannerClosing", { type })
  if (days > 3)
    return `${prefix} ${uiText(locale, "recruitmentBannerDays", { days })}`
  if (days > 0) return `${prefix} ${days}D ${hours}H ${minutes}M`
  if (hours > 0) return `${prefix} ${hours}H ${minutes}M`
  if (minutes > 0) return `${prefix} ${minutes}M ${seconds}S`
  return `${prefix} ${seconds}S`
}

export function RecruitmentRollingBanner({
  endTime,
  initialNow,
  recruitmentType
}: RecruitmentRollingBannerProps) {
  const locale = normalizeLocale(useLocale())
  const [now, setNow] = useState(initialNow)

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const label = formatTimeLeft(
    endTime - now,
    locale,
    recruitmentType ?? "general"
  )
  const segments = Array(SEGMENT_COUNT).fill(label)
  const doubled = [...segments, ...segments]

  return (
    <section className="bg-grapefruit border-licorice -mt-1 flex h-14 w-full items-center overflow-hidden border-b px-4">
      <div
        className="animate-scroll flex will-change-transform"
        style={{ animationDuration: "30s" }}>
        {doubled.map((text, i) => (
          <span
            key={i}
            aria-hidden={i > 0}
            className="mx-10 shrink-0 text-sm font-bold tracking-widest whitespace-nowrap">
            {text}
          </span>
        ))}
      </div>
    </section>
  )
}
