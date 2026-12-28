import { BS_MONTH_DAYS, BS_YEAR_START_AD } from './bsData'
import type { AdDate, BsDate } from './types'

const MS_PER_DAY = 86_400_000

function adToUtcMs(ad: AdDate): number {
  return Date.UTC(ad.year, ad.month - 1, ad.day)
}

function utcMsToAd(ms: number): AdDate {
  const d = new Date(ms)
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  }
}

export function addDaysToAd(ad: AdDate, deltaDays: number): AdDate {
  return utcMsToAd(adToUtcMs(ad) + deltaDays * MS_PER_DAY)
}

export function getAdDayOfWeek(ad: AdDate): number {
  return new Date(adToUtcMs(ad)).getUTCDay()
}

export function getDaysInBsMonth(year: number, month: number): number {
  const yearMonths = BS_MONTH_DAYS[year]
  if (!yearMonths || month < 1 || month > 12) {
    throw new RangeError(`Unsupported BS year/month: ${year}-${month}`)
  }
  return yearMonths[month - 1]
}

export function bsToAd(bs: BsDate): AdDate {
  const yearStart = BS_YEAR_START_AD[bs.year]
  const yearMonths = BS_MONTH_DAYS[bs.year]
  if (!yearStart || !yearMonths) {
    throw new RangeError(`Unsupported BS year: ${bs.year}`)
  }
  if (bs.month < 1 || bs.month > 12) {
    throw new RangeError(`Invalid BS month: ${bs.month}`)
  }
  const maxDay = yearMonths[bs.month - 1]
  if (bs.day < 1 || bs.day > maxDay) {
    throw new RangeError(`Invalid BS day ${bs.day} for ${bs.year}-${bs.month}`)
  }

  let dayOffset = bs.day - 1
  for (let m = 0; m < bs.month - 1; m++) {
    dayOffset += yearMonths[m]
  }
  return addDaysToAd(yearStart, dayOffset)
}

export function adToBs(ad: AdDate): BsDate | null {
  const targetMs = adToUtcMs(ad)

  for (const yearStr of Object.keys(BS_YEAR_START_AD)) {
    const year = Number(yearStr)
    const startMs = adToUtcMs(BS_YEAR_START_AD[year])
    const months = BS_MONTH_DAYS[year]
    const totalDays = months.reduce((sum, d) => sum + d, 0)
    const diffDays = Math.floor((targetMs - startMs) / MS_PER_DAY)

    if (diffDays >= 0 && diffDays < totalDays) {
      let remaining = diffDays
      for (let m = 0; m < 12; m++) {
        if (remaining < months[m]) {
          return { year, month: m + 1, day: remaining + 1 }
        }
        remaining -= months[m]
      }
    }
  }

  return null
}

export function isSameBsDate(a: BsDate, b: BsDate): boolean {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

export function isSameAdDate(a: AdDate, b: AdDate): boolean {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

/**
 * Returns the current date in Nepal Standard Time (Asia/Kathmandu, UTC+5:45),
 * so "Today" always matches Nepal's calendar regardless of device timezone.
 */
export function getTodayInNepal(now: Date = new Date()): { ad: AdDate; bs: BsDate | null } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })
  const parts = formatter.formatToParts(now)
  const year = Number(parts.find((p) => p.type === 'year')?.value)
  const month = Number(parts.find((p) => p.type === 'month')?.value)
  const day = Number(parts.find((p) => p.type === 'day')?.value)

  const ad: AdDate = { year, month, day }
  return { ad, bs: adToBs(ad) }
}
