import { getEventsForMonth } from '../data/events'
import { formatAdSpan } from '../i18n/locale'
import { PREV_YEAR_CHAITRA_DAYS } from './bsData'
import {
  addDaysToAd,
  bsToAd,
  getAdDayOfWeek,
  getDaysInBsMonth,
  isSameAdDate,
} from './converter'
import type { AdDate, BsDate, CalendarDayCell, CalendarEvent, MonthGrid } from './types'

function getPrevMonthMeta(year: number, month: number): { year: number; month: number; days: number } {
  if (month > 1) {
    return { year, month: month - 1, days: getDaysInBsMonth(year, month - 1) }
  }
  return {
    year: year - 1,
    month: 12,
    days: PREV_YEAR_CHAITRA_DAYS[year] ?? 30,
  }
}

function getNextMonthMeta(year: number, month: number): { year: number; month: number } {
  if (month < 12) {
    return { year, month: month + 1 }
  }
  return { year: year + 1, month: 1 }
}

export function buildMonthGrid(year: number, month: number, todayAd: AdDate): MonthGrid {
  const daysInMonth = getDaysInBsMonth(year, month)
  const firstDayAd = bsToAd({ year, month, day: 1 })
  const lastDayAd = bsToAd({ year, month, day: daysInMonth })
  const startWeekday = getAdDayOfWeek(firstDayAd) // 0 = Sunday .. 6 = Saturday

  const events = getEventsForMonth(year, month)
  const eventsByDay = new Map<number, CalendarEvent[]>()
  for (const event of events) {
    const existing = eventsByDay.get(event.day)
    if (existing) {
      existing.push(event)
    } else {
      eventsByDay.set(event.day, [event])
    }
  }

  const cells: CalendarDayCell[] = []

  // Leading days from previous BS month
  const prevMeta = getPrevMonthMeta(year, month)
  for (let i = startWeekday - 1; i >= 0; i--) {
    const bsDay = prevMeta.days - i
    const ad = addDaysToAd(firstDayAd, -(i + 1))
    const dayOfWeek = getAdDayOfWeek(ad)
    cells.push({
      bs: { year: prevMeta.year, month: prevMeta.month, day: bsDay },
      ad,
      dayOfWeek,
      isCurrentMonth: false,
      isToday: isSameAdDate(ad, todayAd),
      isSaturday: dayOfWeek === 6,
      events: [],
      isPublicHoliday: false,
    })
  }

  // Current BS month days
  const monthEvents: MonthGrid['monthEvents'] = []
  for (let day = 1; day <= daysInMonth; day++) {
    const bs: BsDate = { year, month, day }
    const ad = addDaysToAd(firstDayAd, day - 1)
    const dayOfWeek = getAdDayOfWeek(ad)
    const dayEvents = eventsByDay.get(day) ?? []
    const isPublicHoliday = dayEvents.some((e) => e.isPublicHoliday)

    cells.push({
      bs,
      ad,
      dayOfWeek,
      isCurrentMonth: true,
      isToday: isSameAdDate(ad, todayAd),
      isSaturday: dayOfWeek === 6,
      events: dayEvents,
      isPublicHoliday,
    })

    for (const event of dayEvents) {
      monthEvents.push({ bs, ad, dayOfWeek, event })
    }
  }

  // Trailing days from next BS month to complete the final 7-day row
  const nextMeta = getNextMonthMeta(year, month)
  const remainder = cells.length % 7
  const trailingCount = remainder === 0 ? 0 : 7 - remainder
  for (let i = 1; i <= trailingCount; i++) {
    const ad = addDaysToAd(lastDayAd, i)
    const dayOfWeek = getAdDayOfWeek(ad)
    cells.push({
      bs: { year: nextMeta.year, month: nextMeta.month, day: i },
      ad,
      dayOfWeek,
      isCurrentMonth: false,
      isToday: isSameAdDate(ad, todayAd),
      isSaturday: dayOfWeek === 6,
      events: [],
      isPublicHoliday: false,
    })
  }

  return {
    year,
    month,
    days: cells,
    adSpanLabel: formatAdSpan(firstDayAd, lastDayAd),
    monthEvents,
  }
}
