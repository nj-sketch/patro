# Patro — नेपाली पात्रो २०८३

A clean, ad-free, mobile-first **Nepali Calendar (Bikram Sambat)** with corresponding **English (AD)** dates, public holidays, and major festivals.

## Why This Exists

Most Nepali calendar apps have become crowded with ads, banners, and unrelated feeds—pushing the actual calendar smaller and smaller. **Patro** is an open-source alternative built with one goal: **put the dates front and center**.

- **Zero ads, zero clutter** — fast, lightweight, and distraction-free.
- **Mobile-first** — designed to live on your phone's home screen with large, high-contrast dates and swipe left/right month navigation.
- **Dual BS & AD dates** — clear Bikram Sambat dates paired with corresponding Gregorian dates (including month transitions).
- **Nepalese holidays & festivals** — Saturdays and official public holidays highlighted in red, with a filterable monthly list for **2083 BS** (`Apr 2026 – Apr 2027`).
- **Bilingual (`नेपाली` / `EN`)** — instant toggle between Devanagari and English, saved locally on your device.
- **Nepal Standard Time aware** — always highlights the current date in `Asia/Kathmandu` (UTC+5:45), wherever you are.

## Add to Your Phone Home Screen

Once deployed over HTTPS:
- **Android (Chrome)**: Open the URL → menu (`⋮`) → **Add to Home screen** / **Install app**.
- **iPhone (Safari)**: Open the URL → **Share** → **Add to Home Screen**.

## Adding Future BS Years

Bikram Sambat month lengths (29–32 days) and lunar festival dates vary each year:
1. Add the new year's AD start date and 12 month lengths to [src/calendar/bsData.ts](./src/calendar/bsData.ts).
2. Add a `<year>.json` file under [src/data/events/](./src/data/events/) and register it in [src/data/events/index.ts](./src/data/events/index.ts).

## Local Development

```bash
pnpm install
pnpm dev
```

Run tests and production build:

```bash
pnpm test
pnpm build
```

## License

[MIT](./LICENSE)
