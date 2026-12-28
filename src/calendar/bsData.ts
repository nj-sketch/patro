import type { AdDate } from './types'

/**
 * Verified Bikram Sambat month lengths (Baisakh..Chaitra) for 2083 BS.
 * Reference: Nepal Panchanga Nirnayak Samiti / nepalicalendar.rat32.com
 * Anchor: 2083-01-01 BS = 2026-04-14 AD (Tuesday)
 * Total days in 2083 BS = 365 (ends 2083-12-30 BS = 2027-04-13 AD)
 */
export const BS_YEAR_START_AD: Record<number, AdDate> = {
  2083: { year: 2026, month: 4, day: 14 },
}

export const BS_MONTH_DAYS: Record<number, readonly number[]> = {
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
}

export const SUPPORTED_BS_YEARS = Object.keys(BS_MONTH_DAYS).map(Number)

/** Previous year's Chaitra day count so Baisakh leading cells show exact BS dates */
export const PREV_YEAR_CHAITRA_DAYS: Record<number, number> = {
  2083: 30, // Chaitra 2082 has 30 days (ends Apr 13, 2026)
}
