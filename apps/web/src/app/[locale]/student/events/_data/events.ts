import type { Event } from "@/components/shared/hooks/api/useEvents"
import { eventDateTimeToEpochSeconds } from "@/lib/utils"

function toSeconds(date: Event["eventStart"]) {
  return eventDateTimeToEpochSeconds(date) ?? Number.MAX_SAFE_INTEGER
}

export function getUpcomingEvents(events: Event[], nowInSeconds: number) {
  const sorted = events
    .slice()
    .sort((a, b) => toSeconds(a.eventStart) - toSeconds(b.eventStart))

  return sorted.filter(event => {
    const startSeconds =
      eventDateTimeToEpochSeconds(event.eventStart) ?? nowInSeconds
    const endSeconds =
      eventDateTimeToEpochSeconds(event.eventEnd) ?? startSeconds
    const registrationSeconds =
      eventDateTimeToEpochSeconds(event.registrationEnd) ?? startSeconds

    return (
      Math.max(startSeconds, endSeconds, registrationSeconds) >= nowInSeconds
    )
  })
}
