import { useRef } from 'react'
import { Button } from 'react-aria-components'
import { isSameBsDate } from '../calendar/converter'
import type { BsDate, CalendarDayCell, Locale } from '../calendar/types'
import { AD_MONTH_SHORT, WEEKDAY_SHORT, formatNumber } from '../i18n/locale'

interface CalendarGridProps {
  days: CalendarDayCell[]
  selectedDate: BsDate
  locale: Locale
  onSelectDay: (cell: CalendarDayCell) => void
  onSwipeLeft: () => void
  onSwipeRight: () => void
}

export function CalendarGrid({
  days,
  selectedDate,
  locale,
  onSelectDay,
  onSwipeLeft,
  onSwipeRight,
}: CalendarGridProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const weekdays = WEEKDAY_SHORT[locale]

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    if (touch) {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY }
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current
    const touch = e.changedTouches[0]
    touchStartRef.current = null
    if (!start || !touch) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        onSwipeLeft()
      } else {
        onSwipeRight()
      }
    }
  }

  return (
    <section
      aria-label="Nepali Calendar Grid"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
    >
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
        {weekdays.map((day, idx) => (
          <div
            key={day}
            className={`py-2 text-center text-xs font-bold tracking-wide uppercase sm:py-2.5 ${
              idx === 6 ? 'text-red-700' : 'text-slate-700'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 divide-x divide-y divide-slate-200/80">
        {days.map((cell) => {
          const isSelected = cell.isCurrentMonth && isSameBsDate(cell.bs, selectedDate)
          const isRed = cell.isSaturday || cell.isPublicHoliday
          const firstEvent = cell.events[0]
          const adLabel =
            cell.ad.day === 1
              ? `${AD_MONTH_SHORT.en[cell.ad.month - 1]} ${cell.ad.day}`
              : String(cell.ad.day)

          let cellBg = 'bg-white hover:bg-slate-50'
          if (!cell.isCurrentMonth) {
            cellBg = 'bg-slate-50 hover:bg-slate-100'
          } else if (cell.isToday && isSelected) {
            cellBg = 'bg-slate-950 text-white'
          } else if (isSelected) {
            cellBg = 'bg-slate-900 text-white'
          } else if (cell.isToday) {
            cellBg = 'bg-blue-50 ring-2 ring-inset ring-blue-700'
          } else if (cell.isPublicHoliday) {
            cellBg = 'bg-red-50/70 hover:bg-red-50'
          }

          const isDarkSurface = cell.isCurrentMonth && isSelected

          return (
            <Button
              key={`${cell.bs.year}-${cell.bs.month}-${cell.bs.day}`}
              onPress={() => onSelectDay(cell)}
              className={`calendar-day-cell relative flex min-h-[70px] cursor-pointer flex-col justify-between p-1.5 text-left transition data-[pressed]:scale-[0.98] sm:min-h-[92px] sm:p-2.5 ${cellBg}`}
            >
              {/* Top row: Large BS Day + Event indicator */}
              <div className="flex w-full items-start justify-between gap-0.5">
                <span
                  className={`text-xl leading-none font-bold tabular-nums sm:text-2xl ${
                    !cell.isCurrentMonth
                      ? isRed
                        ? 'text-red-300'
                        : 'text-slate-400'
                      : isDarkSurface
                        ? 'text-white'
                        : isRed
                          ? 'text-red-700'
                          : 'text-slate-950'
                  }`}
                >
                  {formatNumber(cell.bs.day, locale)}
                </span>

                {cell.isCurrentMonth && cell.events.length > 0 && (
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      isDarkSurface
                        ? 'bg-amber-300'
                        : cell.isPublicHoliday
                          ? 'bg-red-700'
                          : firstEvent?.category === 'festival'
                            ? 'bg-amber-600'
                            : 'bg-blue-700'
                    }`}
                  />
                )}
              </div>

              {/* Event title preview on larger screens */}
              {cell.isCurrentMonth && firstEvent && (
                <span
                  className={`mt-1 hidden truncate text-[11px] leading-tight font-medium sm:block ${
                    isDarkSurface
                      ? 'text-slate-100'
                      : cell.isPublicHoliday
                        ? 'text-red-800'
                        : 'text-slate-700'
                  }`}
                >
                  {firstEvent.title[locale]}
                </span>
              )}

              {/* Bottom row: Today dot (if today) + High-contrast AD Date */}
              <div className="mt-auto flex w-full items-end justify-between gap-1">
                {cell.isCurrentMonth && cell.isToday ? (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isDarkSurface ? 'bg-sky-400' : 'bg-blue-700'
                    }`}
                  />
                ) : (
                  <span />
                )}
                <span
                  className={`text-[11px] leading-none font-semibold tabular-nums sm:text-xs ${
                    !cell.isCurrentMonth
                      ? 'text-slate-400'
                      : isDarkSurface
                        ? 'text-slate-200'
                        : cell.ad.day === 1
                          ? 'text-blue-800'
                          : 'text-slate-600'
                  }`}
                >
                  {adLabel}
                </span>
              </div>
            </Button>
          )
        })}
      </div>
    </section>
  )
}
