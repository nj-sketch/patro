import { describe, expect, it } from 'vitest'
import { adToBs, bsToAd, getAdDayOfWeek, getDaysInBsMonth } from './converter'
import { buildMonthGrid } from './grid'

describe('BS <-> AD converter for 2083 BS', () => {
  it('maps Baisakh 1, 2083 BS to April 14, 2026 AD (Tuesday)', () => {
    const ad = bsToAd({ year: 2083, month: 1, day: 1 })
    expect(ad).toEqual({ year: 2026, month: 4, day: 14 })
    expect(getAdDayOfWeek(ad)).toBe(2) // Tuesday
    expect(adToBs(ad)).toEqual({ year: 2083, month: 1, day: 1 })
  })

  it('handles 32-day Ashad 2083 BS accurately', () => {
    expect(getDaysInBsMonth(2083, 3)).toBe(32)
    expect(bsToAd({ year: 2083, month: 3, day: 32 })).toEqual({
      year: 2026,
      month: 7,
      day: 16,
    })
    expect(bsToAd({ year: 2083, month: 4, day: 1 })).toEqual({
      year: 2026,
      month: 7,
      day: 17,
    })
  })

  it('maps Poush 13, 2083 BS to Dec 28, 2026 (Monday) and Poush 17 to Jan 1, 2027', () => {
    const dec28 = bsToAd({ year: 2083, month: 9, day: 13 })
    expect(dec28).toEqual({ year: 2026, month: 12, day: 28 })
    expect(getAdDayOfWeek(dec28)).toBe(1) // Monday
    expect(adToBs({ year: 2026, month: 12, day: 28 })).toEqual({
      year: 2083,
      month: 9,
      day: 13,
    })

    expect(bsToAd({ year: 2083, month: 9, day: 17 })).toEqual({
      year: 2027,
      month: 1,
      day: 1,
    })
  })

  it('maps Chaitra 30, 2083 BS to April 13, 2027 AD', () => {
    const lastDay = bsToAd({ year: 2083, month: 12, day: 30 })
    expect(lastDay).toEqual({ year: 2027, month: 4, day: 13 })
    expect(adToBs(lastDay)).toEqual({ year: 2083, month: 12, day: 30 })
  })

  it('builds a valid 7-column month grid with holidays and AD span labels', () => {
    const grid = buildMonthGrid(2083, 9, { year: 2026, month: 12, day: 28 })
    expect(grid.days.length % 7).toBe(0)
    expect(grid.adSpanLabel.en).toBe('Dec 2026 / Jan 2027')

    const todayCell = grid.days.find((c) => c.isToday)
    expect(todayCell?.bs).toEqual({ year: 2083, month: 9, day: 13 })

    const tamulhosar = grid.days.find((c) => c.isCurrentMonth && c.bs.day === 15)
    expect(tamulhosar?.isPublicHoliday).toBe(true)
    expect(tamulhosar?.events[0]?.title.en).toBe('Tamu Lhosar')
  })
})
