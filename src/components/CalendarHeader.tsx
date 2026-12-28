import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button, Dialog, DialogTrigger, Popover } from 'react-aria-components'
import type { Locale } from '../calendar/types'
import { BS_MONTH_NAMES, UI_STRINGS, formatNumber } from '../i18n/locale'

interface CalendarHeaderProps {
  year: number
  month: number
  adSpanLabel: { ne: string; en: string }
  locale: Locale
  canGoPrev: boolean
  canGoNext: boolean
  isViewingTodayMonth: boolean
  onPrevMonth: () => void
  onNextMonth: () => void
  onSelectMonth: (month: number) => void
  onGoToday: () => void
  onToggleLocale: () => void
}

export function CalendarHeader({
  year,
  month,
  adSpanLabel,
  locale,
  canGoPrev,
  canGoNext,
  isViewingTodayMonth,
  onPrevMonth,
  onNextMonth,
  onSelectMonth,
  onGoToday,
  onToggleLocale,
}: CalendarHeaderProps) {
  const monthNames = BS_MONTH_NAMES[locale]

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-2.5 py-2 sm:px-6 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <Button
            onPress={onPrevMonth}
            isDisabled={!canGoPrev}
            aria-label={UI_STRINGS.prevMonth[locale]}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[hovered]:bg-slate-100 data-[pressed]:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          {/* React Aria Month Picker Popover */}
          <DialogTrigger>
            <Button
              aria-label={UI_STRINGS.selectMonth[locale]}
              className="group flex min-w-0 cursor-pointer flex-col items-start rounded-xl px-2 py-1 text-left transition data-[hovered]:bg-slate-100 data-[pressed]:scale-[0.99]"
            >
              <span className="inline-flex items-center gap-1 text-lg leading-tight font-bold text-slate-950 sm:text-xl">
                <span>
                  {monthNames[month - 1]} {formatNumber(year, locale)}
                </span>
                <ChevronDown
                  className="h-4 w-4 text-slate-600 transition-transform duration-150 group-aria-expanded:rotate-180"
                  aria-hidden="true"
                />
              </span>
              <span className="truncate text-xs font-medium text-slate-600">
                {adSpanLabel[locale]}
              </span>
            </Button>

            <Popover
              placement="bottom start"
              offset={8}
              className="z-30 w-64 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg ring-1 ring-slate-950/5 outline-none sm:w-72"
            >
              <Dialog aria-label={UI_STRINGS.selectMonth[locale]} className="outline-none">
                {({ close }) => (
                  <div className="grid grid-cols-3 gap-1.5">
                    {monthNames.map((name, idx) => {
                      const m = idx + 1
                      const isActive = m === month
                      return (
                        <Button
                          key={name}
                          onPress={() => {
                            onSelectMonth(m)
                            close()
                          }}
                          aria-current={isActive ? 'date' : undefined}
                          className={`cursor-pointer rounded-xl px-2 py-2.5 text-center text-sm font-semibold transition data-[pressed]:scale-95 ${
                            isActive
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-50 text-slate-800 data-[hovered]:bg-slate-100'
                          }`}
                        >
                          {name}
                        </Button>
                      )
                    })}
                  </div>
                )}
              </Dialog>
            </Popover>
          </DialogTrigger>

          <Button
            onPress={onNextMonth}
            isDisabled={!canGoNext}
            aria-label={UI_STRINGS.nextMonth[locale]}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[hovered]:bg-slate-100 data-[pressed]:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {!isViewingTodayMonth && (
            <Button
              onPress={onGoToday}
              className="cursor-pointer rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900 transition data-[hovered]:bg-slate-100 data-[pressed]:scale-95 sm:px-3"
            >
              {UI_STRINGS.today[locale]}
            </Button>
          )}
          <Button
            onPress={onToggleLocale}
            aria-label={locale === 'ne' ? 'Switch to English' : 'नेपाली भाषामा बदल्नुहोस्'}
            className="cursor-pointer rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition data-[hovered]:bg-slate-800 data-[pressed]:scale-95"
          >
            {locale === 'ne' ? 'EN' : 'नेपाली'}
          </Button>
        </div>
      </div>
    </header>
  )
}
