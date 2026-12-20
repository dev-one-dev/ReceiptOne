# Article image credits

Every article photo is a Pixabay image, downloaded through the Pixabay API and
self-hosted in `public/articles/` (never hotlinked). Each was cropped to 16:9
and saved as `{slug}.webp` (1280x720, article hero), `{slug}-card.webp`
(800x450, cards) and `{slug}-og.jpg` (1200x630, og:image / twitter:image).

Licence: [Pixabay Content License](https://pixabay.com/service/license-summary/).
Free for commercial use, no attribution required; credit is not displayed on
the site and is kept here for the record. The API serves at most 1280 px wide,
so each hero is the 1280 px download cropped to 16:9, never enlarged (until
2026-11-14 the heroes were upscaled to 1600x900).

Each hero also has 480, 672 and 960 px copies (`{slug}-480.webp`,
`-672.webp`, `-960.webp`, WebP quality 75) for the article page's `srcset`,
scaled down from the 1280 hero by `node scripts/generate-hero-variants.mjs`.
Run it after adding a hero; it skips copies that are already up to date.

## Canada (/articles)

| Article | File | Pixabay page | Image ID | Author | Downloaded |
|---|---|---|---|---|---|
| cra-receipt-rules-canada | `public/articles/cra-receipt-rules-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/coffee-cafe-latte-cappuccino-cup-2631739/ | 2631739 | StockSnap | 2026-11-14 |
| digital-receipts-canada-are-they-valid | `public/articles/digital-receipts-canada-are-they-valid.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/computer-laptop-desk-headphone-2786081/ | 2786081 | ClickerHappy | 2026-11-14 |
| cra-audit-proof-expenses | `public/articles/cra-audit-proof-expenses.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/collector-documents-office-folder-3930337/ | 3930337 | Angelo_Giordano | 2026-11-14 |
| expense-tracking-canada-freelancers | `public/articles/expense-tracking-canada-freelancers.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/accounting-report-credit-card-761599/ | 761599 | 777546 | 2026-11-14 |
| track-gst-hst-business-expenses | `public/articles/track-gst-hst-business-expenses.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/money-dollars-coins-silver-506847/ | 506847 | lecho0047 | 2026-11-14 |
| mileage-deduction-canada-freelancers | `public/articles/mileage-deduction-canada-freelancers.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/speedometer-kilometre-4781/ | 4781 | LoggaWiggler | 2026-11-14 |
| mileage-tracking-apps-canada | `public/articles/mileage-tracking-apps-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/canada-landscape-road-highway-2656639/ | 2656639 | 12019 | 2026-11-14 |
| freelancer-taxes-canada-guide | `public/articles/freelancer-taxes-canada-guide.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/business-calculator-calculation-861325/ | 861325 | Edar | 2026-11-14 |
| self-employed-tax-deductions-canada | `public/articles/self-employed-tax-deductions-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/workspace-coffee-laptop-macbook-1280538/ | 1280538 | freephotocc | 2026-11-14 |
| home-office-deduction-canadian-freelancers | `public/articles/home-office-deduction-canadian-freelancers.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/workplace-workspace-home-office-5517744/ | 5517744 | ricardorv30 | 2026-11-14 |
| t2125-form-guide-canada | `public/articles/t2125-form-guide-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/office-selection-write-paper-3199659/ | 3199659 | analogicus | 2026-11-14 |
| receipt-scanner-apps-canada-comparison | `public/articles/receipt-scanner-apps-canada-comparison.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/mobile-phone-headphones-fall-leaves-5976734/ | 5976734 | Hassas_Arts | 2026-11-14 |
| quickbooks-vs-receiptone-canada | `public/articles/quickbooks-vs-receiptone-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/coffee-caffeine-beverage-table-2425303/ | 2425303 | Engin_Akyurt | 2026-11-14 |
| spreadsheet-vs-expense-app | `public/articles/spreadsheet-vs-expense-app.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/cup-notebook-work-coffee-business-5508208/ | 5508208 | ds_30 | 2026-11-14 |
| cra-audit-guide-self-employed-canada | `public/articles/cra-audit-guide-self-employed-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/audit-accounting-ledger-figures-4190945/ | 4190945 | Tumisu | 2026-11-14 |
| bookkeeping-self-employed-canada | `public/articles/bookkeeping-self-employed-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/desk-smartphone-iphone-notebook-3076954/ | 3076954 | Ylanite | 2026-11-14 |
| daily-receipt-routine | `public/articles/daily-receipt-routine.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/hand-man-watch-work-desk-1076597/ | 1076597 | andrewlloydgordon | 2026-11-14 |
| month-end-bookkeeping-checklist-canada | `public/articles/month-end-bookkeeping-checklist-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/checklist-goals-box-notebook-pen-2589418/ | 2589418 | StockSnap | 2026-11-14 |
| separate-business-personal-finances-canada | `public/articles/separate-business-personal-finances-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/back-to-school-registerbox-1538863/ | 1538863 | PIRO4D | 2026-11-14 |
| year-end-checklist-accountant-canada | `public/articles/year-end-checklist-accountant-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/note-box-index-box-index-8907986/ | 8907986 | danieltibi | 2026-11-14 |
| tax-deductions-rideshare-delivery-drivers-canada | `public/articles/tax-deductions-rideshare-delivery-drivers-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/car-blur-blurry-bokeh-background-1168158/ | 1168158 | IgorShubin | 2026-11-16 |
| sales-tax-by-province-self-employed-canada | `public/articles/sales-tax-by-province-self-employed-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/accounting-finances-coins-343067/ | 343067 | wilkernet | 2026-11-16 |
| bc-pst-self-employed | `public/articles/bc-pst-self-employed.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/vancouver-canada-skyline-sky-107348/ | 107348 | 12019 | 2026-11-16 |
| cra-mileage-rate-canada | `public/articles/cra-mileage-rate-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/mileage-car-speed-dashboard-1384002/ | 1384002 | keem1201 | 2026-12-19 |
| phone-internet-deduction-self-employed-canada | `public/articles/phone-internet-deduction-self-employed-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/company-data-table-wlan-internet-3376859/ | 3376859 | USA-Reiseblogger | 2026-12-19 |
| capital-cost-allowance-self-employed-canada | `public/articles/capital-cost-allowance-self-employed-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/tools-construct-craft-repair-864983/ | 864983 | picjumbo_com | 2026-12-19 |
| meals-entertainment-50-percent-rule-canada | `public/articles/meals-entertainment-50-percent-rule-canada.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/wine-restaurant-drink-food-red-3219850/ | 3219850 | Engin_Akyurt | 2026-12-20 |

## Hub link cards (/articles)

Cards on the hub that link to a site page rather than an article. Card size
only (800x450); the linked page has no hero and keeps the site og:image.

| Card | File | Pixabay page | Image ID | Author | Downloaded |
|---|---|---|---|---|---|
| /ca/tax-deadlines (Part 01) | `public/articles/tax-deadlines-card.webp` | https://pixabay.com/photos/calendar-date-time-month-week-660670/ | 660670 | tigerlily713 | 2026-11-14 |
| /ca/mileage-log-template (Part 04) | `public/articles/mileage-log-template-card.webp` | https://pixabay.com/photos/notepad-glasses-travel-planning-1130743/ | 1130743 | DariuszSankowski | 2026-11-16 |

## United States (/us/articles)

| Article | File | Pixabay page | Image ID | Author | Downloaded |
|---|---|---|---|---|---|
| irs-business-expense-deduction-rules | `public/articles/irs-business-expense-deduction-rules.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/accountant-accounting-adviser-1238598/ | 1238598 | Shutterbug26 | 2026-11-14 |
| irs-receipt-documentation-requirements | `public/articles/irs-receipt-documentation-requirements.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/computer-desk-electronics-keyboard-1867741/ | 1867741 | Pexels | 2026-11-14 |
| schedule-c-deductions-guide-us-freelancers | `public/articles/schedule-c-deductions-guide-us-freelancers.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/heap-paper-side-note-3324375/ | 3324375 | Anyusha | 2026-11-14 |
| self-employed-tax-deductions-us | `public/articles/self-employed-tax-deductions-us.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/piggy-bank-save-up-piggy-economical-1595992/ | 1595992 | andibreit | 2026-11-14 |
| 1099-contractor-tax-guide-us | `public/articles/1099-contractor-tax-guide-us.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/desk-laptop-notebook-pen-workspace-593327/ | 593327 | StartupStockPhotos | 2026-11-14 |
| quarterly-estimated-taxes-us-freelancers | `public/articles/quarterly-estimated-taxes-us-freelancers.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/calendar-pen-paper-clip-ruler-2559888/ | 2559888 | StockSnap | 2026-11-14 |
| irs-mileage-rate-self-employed | `public/articles/irs-mileage-rate-self-employed.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/road-sandstone-sunset-pavement-1303617/ | 1303617 | elizabethannphotolv | 2026-11-14 |
| home-office-deduction-form-8829-us | `public/articles/home-office-deduction-form-8829-us.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/office-home-house-desk-chair-lamp-1078869/ | 1078869 | ErikaWittlieb | 2026-11-14 |
| sales-tax-business-expenses-us | `public/articles/sales-tax-business-expenses-us.webp` (+ `-card.webp`, `-og.jpg`) | https://pixabay.com/photos/vintage-cash-register-no-sale-842337/ | 842337 | rose_mcavoy | 2026-11-14 |
