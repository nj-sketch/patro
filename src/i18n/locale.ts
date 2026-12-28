import type { AdDate, BsDate, Locale } from '../calendar/types'

const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

export function toNepaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => NEPALI_DIGITS[Number(digit)])
}

export function formatNumber(value: number | string, locale: Locale): string {
  return locale === 'ne' ? toNepaliDigits(value) : String(value)
}

export const BS_MONTH_NAMES: Record<Locale, readonly string[]> = {
  ne: [
    'वैशाख',
    'जेठ',
    'असार',
    'साउन',
    'भदौ',
    'असोज',
    'कार्तिक',
    'मंसिर',
    'पुस',
    'माघ',
    'फागुन',
    'चैत',
  ],
  en: [
    'Baisakh',
    'Jestha',
    'Ashad',
    'Shrawan',
    'Bhadra',
    'Ashoj',
    'Kartik',
    'Mangsir',
    'Poush',
    'Magh',
    'Falgun',
    'Chaitra',
  ],
}

export const AD_MONTH_SHORT: Record<Locale, readonly string[]> = {
  ne: ['जन', 'फेब', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अग', 'सेप्ट', 'अक्टो', 'नोभे', 'डिसे'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

export const AD_MONTH_FULL: readonly string[] = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const WEEKDAY_SHORT: Record<Locale, readonly string[]> = {
  ne: ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
}

export const WEEKDAY_FULL: Record<Locale, readonly string[]> = {
  ne: ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
}

export function formatBsDateFull(bs: BsDate, locale: Locale): string {
  const monthName = BS_MONTH_NAMES[locale][bs.month - 1]
  const day = formatNumber(bs.day, locale)
  const year = formatNumber(bs.year, locale)
  return locale === 'ne' ? `${day} ${monthName} ${year}` : `${monthName} ${day}, ${year} BS`
}

export function formatAdDateFull(ad: AdDate): string {
  return `${AD_MONTH_FULL[ad.month - 1]} ${ad.day}, ${ad.year}`
}

export function formatAdSpan(firstAd: AdDate, lastAd: AdDate): { ne: string; en: string } {
  const m1En = AD_MONTH_SHORT.en[firstAd.month - 1]
  const m2En = AD_MONTH_SHORT.en[lastAd.month - 1]
  const m1Ne = AD_MONTH_SHORT.ne[firstAd.month - 1]
  const m2Ne = AD_MONTH_SHORT.ne[lastAd.month - 1]

  if (firstAd.year === lastAd.year) {
    return {
      en: `${m1En}/${m2En} ${firstAd.year}`,
      ne: `${m1Ne}/${m2Ne} ${toNepaliDigits(firstAd.year)}`,
    }
  }
  return {
    en: `${m1En} ${firstAd.year} / ${m2En} ${lastAd.year}`,
    ne: `${m1Ne} ${toNepaliDigits(firstAd.year)} / ${m2Ne} ${toNepaliDigits(lastAd.year)}`,
  }
}

export const UI_STRINGS = {
  appTitle: { ne: 'नेपाली पात्रो', en: 'Nepali Patro' },
  today: { ne: 'आज', en: 'Today' },
  holidaysAndFestivals: { ne: 'यस महिनाका बिदा र चाडपर्व', en: 'Holidays & Festivals' },
  publicHoliday: { ne: 'सार्वजनिक बिदा', en: 'Public Holiday' },
  festival: { ne: 'चाडपर्व', en: 'Festival' },
  observance: { ne: 'दिवस / पर्व', en: 'Observance' },
  noEventsOnDay: { ne: 'यस दिन कुनै विशेष पर्व छैन', en: 'No special events on this day' },
  noEventsInMonth: { ne: 'यस महिनाको लागि कुनै पर्व सूचीबद्ध छैन', en: 'No events listed for this month' },
  allEvents: { ne: 'सबै', en: 'All' },
  holidaysOnly: { ne: 'बिदा मात्र', en: 'Holidays' },
  bsLabel: { ne: 'वि.सं.', en: 'BS' },
  adLabel: { ne: 'ई.सं.', en: 'AD' },
  prevMonth: { ne: 'अघिल्लो महिना', en: 'Previous month' },
  nextMonth: { ne: 'अर्को महिना', en: 'Next month' },
  selectMonth: { ne: 'महिना छान्नुहोस्', en: 'Select month' },
} as const
