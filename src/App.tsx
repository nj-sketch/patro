import { useCallback, useEffect, useMemo, useState } from 'react'
import { SUPPORTED_BS_YEARS } from './calendar/bsData'
import { getTodayInNepal, isSameBsDate } from './calendar/converter'
import { buildMonthGrid } from './calendar/grid'
import type { BsDate, CalendarDayCell, Locale } from './calendar/types'
import { CalendarGrid } from './components/CalendarGrid'
import { CalendarHeader } from './components/CalendarHeader'
import { MonthEventsPanel } from './components/MonthEventsPanel'
import { UI_STRINGS } from './i18n/locale'

const LOCALE_STORAGE_KEY = 'patro-locale'
const ACTIVE_YEAR = SUPPORTED_BS_YEARS[0]

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (saved === 'ne' || saved === 'en') return saved
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'ne'
}

export default function App() {
  const today = useMemo(() => getTodayInNepal(), [])
  const initialBs: BsDate = today.bs ?? { year: ACTIVE_YEAR, month: 1, day: 1 }

  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const [viewYear] = useState<number>(initialBs.year)
  const [viewMonth, setViewMonth] = useState<number>(initialBs.month)
  const [selectedDate, setSelectedDate] = useState<BsDate>(initialBs)

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      // Ignore storage access errors
    }
  }, [locale])

  const grid = useMemo(
    () => buildMonthGrid(viewYear, viewMonth, today.ad),
    [viewYear, viewMonth, today.ad],
  )

  const selectedCell = useMemo(() => {
    const match = grid.days.find(
      (cell) => cell.isCurrentMonth && isSameBsDate(cell.bs, selectedDate),
    )
    if (match) return match
    const todayInMonth = grid.days.find((cell) => cell.isCurrentMonth && cell.isToday)
    return todayInMonth ?? grid.days.find((cell) => cell.isCurrentMonth)!
  }, [grid.days, selectedDate])

  const canGoPrev = viewMonth > 1
  const canGoNext = viewMonth < 12

  const handleSelectMonth = useCallback(
    (nextMonth: number) => {
      setViewMonth(nextMonth)
      if (today.bs && today.bs.year === viewYear && today.bs.month === nextMonth) {
        setSelectedDate(today.bs)
      } else {
        setSelectedDate({ year: viewYear, month: nextMonth, day: 1 })
      }
    },
    [today.bs, viewYear],
  )

  const handlePrevMonth = useCallback(() => {
    if (canGoPrev) handleSelectMonth(viewMonth - 1)
  }, [canGoPrev, handleSelectMonth, viewMonth])

  const handleNextMonth = useCallback(() => {
    if (canGoNext) handleSelectMonth(viewMonth + 1)
  }, [canGoNext, handleSelectMonth, viewMonth])

  const handleGoToday = useCallback(() => {
    if (today.bs) {
      setViewMonth(today.bs.month)
      setSelectedDate(today.bs)
    }
  }, [today.bs])

  const handleSelectDay = useCallback(
    (cell: CalendarDayCell) => {
      if (!cell.isCurrentMonth) {
        if (cell.bs.year === viewYear && cell.bs.month >= 1 && cell.bs.month <= 12) {
          setViewMonth(cell.bs.month)
          setSelectedDate(cell.bs)
        }
        return
      }
      setSelectedDate(cell.bs)
    },
    [viewYear],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) {
        return
      }
      if (e.key === 'ArrowLeft') handlePrevMonth()
      if (e.key === 'ArrowRight') handleNextMonth()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handlePrevMonth, handleNextMonth])

  const isViewingTodayMonth =
    today.bs !== null && today.bs.year === viewYear && today.bs.month === viewMonth

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <CalendarHeader
        year={viewYear}
        month={viewMonth}
        adSpanLabel={grid.adSpanLabel}
        locale={locale}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        isViewingTodayMonth={isViewingTodayMonth}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onSelectMonth={handleSelectMonth}
        onGoToday={handleGoToday}
        onToggleLocale={() => setLocale((prev) => (prev === 'ne' ? 'en' : 'ne'))}
      />

      <main className="mx-auto max-w-5xl px-2 pt-2.5 pb-8 sm:px-6 sm:pt-4">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-5">
          {/* Calendar Grid Column */}
          <div className="space-y-2">
            <CalendarGrid
              days={grid.days}
              selectedDate={selectedCell.bs}
              locale={locale}
              onSelectDay={handleSelectDay}
              onSwipeLeft={handleNextMonth}
              onSwipeRight={handlePrevMonth}
            />

            {/* Compact legend */}
            <div className="flex items-center gap-3 px-1 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-700" />
                {UI_STRINGS.publicHoliday[locale]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-600" />
                {UI_STRINGS.festival[locale]}
              </span>
            </div>
          </div>

          {/* Month Events Column */}
          <MonthEventsPanel
            monthEvents={grid.monthEvents}
            selectedDate={selectedCell.bs}
            locale={locale}
            onSelectEventDate={(bs) => setSelectedDate(bs)}
          />
        </div>
      </main>
    </div>
  )
}
