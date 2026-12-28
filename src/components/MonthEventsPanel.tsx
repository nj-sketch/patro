import { useState } from 'react'
import { Button, ToggleButton, ToggleButtonGroup } from 'react-aria-components'
import type { Key } from 'react-aria-components'
import { isSameBsDate } from '../calendar/converter'
import type { BsDate, Locale, MonthGrid } from '../calendar/types'
import {
  AD_MONTH_SHORT,
  UI_STRINGS,
  WEEKDAY_SHORT,
  formatNumber,
} from '../i18n/locale'

interface MonthEventsPanelProps {
  monthEvents: MonthGrid['monthEvents']
  selectedDate: BsDate
  locale: Locale
  onSelectEventDate: (bs: BsDate) => void
}

export function MonthEventsPanel({
  monthEvents,
  selectedDate,
  locale,
  onSelectEventDate,
}: MonthEventsPanelProps) {
  const [selectedFilter, setSelectedFilter] = useState<Set<Key>>(new Set(['all']))
  const filter = selectedFilter.has('holidays') ? 'holidays' : 'all'

  const holidayCount = monthEvents.filter((item) => item.event.isPublicHoliday).length
  const visibleEvents =
    filter === 'holidays'
      ? monthEvents.filter((item) => item.event.isPublicHoliday)
      : monthEvents

  return (
    <section
      aria-label={UI_STRINGS.holidaysAndFestivals[locale]}
      className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900 sm:text-base">
          {UI_STRINGS.holidaysAndFestivals[locale]}
        </h3>

        <ToggleButtonGroup
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={selectedFilter}
          onSelectionChange={setSelectedFilter}
          aria-label={UI_STRINGS.holidaysAndFestivals[locale]}
          className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold"
        >
          <ToggleButton
            id="all"
            className="cursor-pointer rounded-md px-2.5 py-1 text-slate-700 transition data-[hovered]:text-slate-950 data-[selected]:bg-white data-[selected]:text-slate-950 data-[selected]:shadow-xs"
          >
            {UI_STRINGS.allEvents[locale]} ({formatNumber(monthEvents.length, locale)})
          </ToggleButton>
          <ToggleButton
            id="holidays"
            className="cursor-pointer rounded-md px-2.5 py-1 text-slate-700 transition data-[hovered]:text-slate-950 data-[selected]:bg-red-700 data-[selected]:text-white data-[selected]:shadow-xs"
          >
            {UI_STRINGS.holidaysOnly[locale]} ({formatNumber(holidayCount, locale)})
          </ToggleButton>
        </ToggleButtonGroup>
      </div>

      {visibleEvents.length === 0 ? (
        <p className="mt-4 text-center text-xs font-medium text-slate-600">
          {UI_STRINGS.noEventsInMonth[locale]}
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100">
          {visibleEvents.map(({ bs, ad, dayOfWeek, event }) => {
            const isSelected = isSameBsDate(bs, selectedDate)
            return (
              <li key={`${bs.month}-${bs.day}-${event.title.en}`}>
                <Button
                  onPress={() => onSelectEventDate(bs)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 text-left transition data-[pressed]:scale-[0.99] ${
                    isSelected ? 'bg-slate-100' : 'data-[hovered]:bg-slate-50'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl font-bold ${
                      event.isPublicHoliday
                        ? 'bg-red-100 text-red-800'
                        : event.category === 'festival'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    <span className="text-base leading-none">
                      {formatNumber(bs.day, locale)}
                    </span>
                    <span className="mt-0.5 text-[10px] leading-none font-semibold">
                      {WEEKDAY_SHORT[locale][dayOfWeek]}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold ${
                        event.isPublicHoliday ? 'text-red-800' : 'text-slate-900'
                      }`}
                    >
                      {event.title[locale]}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-600">
                      <span>
                        {AD_MONTH_SHORT.en[ad.month - 1]} {ad.day}, {ad.year}
                      </span>
                      {event.note && <span>· {event.note[locale]}</span>}
                    </div>
                  </div>
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
