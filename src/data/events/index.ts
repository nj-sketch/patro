import type { CalendarEvent } from '../../calendar/types'
import events2083 from './2083.json'

const EVENTS_BY_YEAR: Record<number, CalendarEvent[]> = {
  2083: events2083 as CalendarEvent[],
}

export function getEventsForYear(bsYear: number): CalendarEvent[] {
  return EVENTS_BY_YEAR[bsYear] ?? []
}

export function getEventsForMonth(bsYear: number, bsMonth: number): CalendarEvent[] {
  return getEventsForYear(bsYear)
    .filter((e) => e.month === bsMonth)
    .sort((a, b) => a.day - b.day)
}
