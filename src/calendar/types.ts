export type Locale = 'ne' | 'en'

export interface BsDate {
  year: number
  /** 1-based month: 1 = Baisakh .. 12 = Chaitra */
  month: number
  /** 1-based day: 1..32 */
  day: number
}

export interface AdDate {
  year: number
  /** 1-based month: 1 = January .. 12 = December */
  month: number
  /** 1-based day: 1..31 */
  day: number
}

export type EventCategory = 'holiday' | 'festival' | 'observance'

export interface BilingualText {
  ne: string
  en: string
}

export interface CalendarEvent {
  month: number
  day: number
  title: BilingualText
  isPublicHoliday: boolean
  category: EventCategory
  note?: BilingualText
}

export interface CalendarDayCell {
  bs: BsDate
  ad: AdDate
  dayOfWeek: number
  isCurrentMonth: boolean
  isToday: boolean
  isSaturday: boolean
  events: CalendarEvent[]
  isPublicHoliday: boolean
}

export interface MonthGrid {
  year: number
  month: number
  days: CalendarDayCell[]
  adSpanLabel: {
    ne: string
    en: string
  }
  monthEvents: Array<{
    bs: BsDate
    ad: AdDate
    dayOfWeek: number
    event: CalendarEvent
  }>
}
