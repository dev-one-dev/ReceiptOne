import { Link, useLocation } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/use-lang";
import { isUsPath } from "@/lib/locales";
import { formatPrice, getPlan, TRIAL_DAYS } from "@/lib/pricing";
import { FAQ_VIDEOS, FAQ_VIDEO_HEIGHT, FAQ_VIDEO_WIDTH, type FaqVideo } from "@/lib/faq-videos";

export type QA = {
  q: string;
  a: string;
  /**
   * Anchor id: the item renders with this id, and a page address ending in
   * #<id> opens it (the landing Integrations cards link to their answers).
   */
  id?: string;
  /**
   * `external` renders a plain anchor to an absolute URL instead of a router
   * Link; so does a `to` with a hash (a section or another answer). `en` marks an English-only target linked from a French page.
   */
  link?: { to: string; slug?: string; label: string; external?: boolean; en?: boolean };
  /**
   * How-to clips (at most two) shown under the answer when it is expanded, on
   * the /faq pages only — the landing widget leaves them out.
   */
  videos?: FaqVideo[];
};

/**
 * The Telegram answer is the same in both regions. Every capability here is
 * in the portal's functions/src/telegram (webhook, replies.ts) and its
 * Integrations page; keep it in step with them.
 */
const telegramQA: QA = {
  q: "Is there a Telegram integration?",
  a: "Yes. Our Telegram bot is @ReceiptOne_bot. To connect it, sign in to the ReceiptOne web app, open Integrations, choose Connect Telegram, and scan the QR code with your phone's camera, or tap Open in Telegram if you're on your phone. The code works once and expires after 15 minutes. Then send the bot a photo of a receipt, or an image or PDF file: it reads the receipt, saves it to your account, and replies with the merchant, amount and date and a link to the receipt. If you send a receipt you already have, it tells you instead of saving a copy. You can also ask the ReceiptOne assistant a question in plain text, send /report to get your annual tax report as a PDF or CSV, or send /support to open a support ticket; our team replies in the chat and by email. The bot writes in English or French, following your ReceiptOne language setting. Adding receipts needs an active trial or subscription. To disconnect, open Integrations → Telegram → Disconnect in the web app.",
  link: { to: "https://t.me/ReceiptOne_bot", label: "Open @ReceiptOne_bot", external: true },
  videos: [FAQ_VIDEOS["telegram-connect"]],
};

/**
 * How paying works, the same in both regions. From the portal: every new
 * account gets a trial on sign-up with no payment step (initializeUserPromo,
 * startTrialDays, default 7); the web app sells no subscription and sends
 * users to the stores (profilePage upgradeDialogDesc, Manage on App Store /
 * Google Play). An ended trial or subscription is "Limited mode" in the portal
 * (common readOnly.bodyLimited, src/lib/expiredAccess.ts, on in production) and
 * in the mobile paywall: records stay viewable and editable and receipts can be
 * added by hand; scanning and every other new record need a subscription.
 */
const paymentQA: QA = {
  q: "How do the free trial and payment work?",
  a: "Every new account starts with a 7-day free trial as soon as you sign up, in the app or on the web, and we don't ask for any payment details to start it. To keep scanning receipts after the trial, subscribe in the ReceiptOne app for iPhone or Android: subscriptions are sold through the App Store and Google Play, not on our website or in the web app. You manage or cancel your subscription in your App Store or Google Play account settings. If your trial or subscription ends, your account switches to limited mode: you can still view and edit your records and add receipts by hand, but scanning and other new records need an active subscription.",
};

/**
 * File Manager, the same in both regions: the portal's web-app File Manager
 * page (fileManagerPage). Deleting a file deletes the receipt or report it
 * belongs to.
 */
const fileManagerQA: QA = {
  q: "Where can I find my original receipt files?",
  a: "In the File Manager in the ReceiptOne web app. It keeps your original receipt images and PDFs and your saved reports in one place, by folder and year. You can search, preview, download or delete a file, and upload images or PDFs. Deleting a file also deletes the receipt or report it belongs to.",
};

/**
 * The accounting integrations (QuickBooks Online, Xero, FreshBooks), the same
 * in EN for /ca and /faq; faq.fr.ts carries the French. Each claim is in the
 * portal's functions/src/{quickbooks,xero,freshbooks} (checked 2026-12-21):
 * one way, ReceiptOne to the accounting app; the file attached; personal
 * receipts skipped (QuickBooks always, Xero and FreshBooks by the "Business
 * receipts only" setting, on by default); access needs an active trial or
 * subscription (requireActiveAccess / Q14); automatic sync is a setting, off
 * by default, run every 15 minutes (quickbooksAutoSync) or every hour
 * (xeroAutoSync, freshbooksAutoSync); a resend updates the same document
 * (Xero refuses one that is reconciled or paid: locked_in_xero); a deleted
 * receipt leaves its document in the books (receiptDeleted.ts,
 * portalOnReceiptDeleted.ts). Tax: QuickBooks taxSplit.ts (Q21), Xero
 * mapping.ts (two lines when the rate does not give the receipt's tax),
 * FreshBooks mapping.ts (two tax slots). No Plaid or Wealthsimple here: they
 * are not live.
 */
export const ACCOUNTING_FAQ_IDS = [
  "faq-accounting-software",
  "faq-accounting-tax",
  "faq-accounting-auto-send",
] as const;

const accountingQAs: QA[] = [
  {
    id: ACCOUNTING_FAQ_IDS[0],
    q: "Does ReceiptOne work with QuickBooks Online, Xero or FreshBooks?",
    a: "Yes. Connect your accounting software under Integrations in the ReceiptOne web app. Each receipt is sent with its image or PDF attached: to QuickBooks Online as an expense or a bill, to Xero as a Spend Money transaction or a bill, and to FreshBooks as an expense. By default, personal receipts aren't sent. Receipts go one way, from ReceiptOne to your accounting software. Connecting and sending need an active trial or subscription.",
    link: {
      to: "/ca/integrations/quickbooks",
      label: "How the QuickBooks Online integration works",
    },
  },
  {
    id: ACCOUNTING_FAQ_IDS[1],
    q: "Is GST/HST kept when receipts go to my accounting software?",
    a: "Yes. In QuickBooks Online, recoverable GST, HST and QST go on the matching QuickBooks tax code, and PST is booked as part of the cost. In Xero, the receipt goes on the tax rate you mapped; when that rate doesn't give the tax printed on the receipt, the receipt is split into two lines so the tax amount stays the same. In FreshBooks, the receipt's taxes are sent as they appear on it, in up to two tax lines.",
  },
  {
    id: ACCOUNTING_FAQ_IDS[2],
    q: "Can receipts be sent automatically?",
    a: "Yes, for all three, once you turn on automatic sending in the integration's settings; it's off until you do. ReceiptOne sends new and changed receipts to QuickBooks Online every 15 minutes, and to Xero and FreshBooks about once an hour. You can also choose receipts and send them yourself at any time. Editing a receipt that was already sent updates the same entry in your books instead of creating a second one, unless that entry is reconciled or paid in Xero. Deleting a receipt in ReceiptOne doesn't delete it from your books.",
  },
];

/**
 * Account and data answers, in EN for /ca and /faq; faq.fr.ts carries the
 * French. 40 to 60 words each, the answer first. Checked 2026-12-21 against
 * the web portal (and its live bundle), the mobile app and the legal pages:
 * - cancel, switch: the stores bill and manage plans (portal profilePage,
 *   deleteAccountPage.subscriptionBody; mobile pay_error_has_subscription
 *   "To change your plan, manage it in {store}"); after it ends, scanning
 *   needs a subscription but records stay (common.readOnly.bodyLimited);
 * - trial and prices: pricing.ts; no payment details (initializeUserPromo);
 * - data location: Privacy Policy, section 6;
 * - export, deletion: reportsPage.zip, deleteAccountPage (within 7 days);
 * - accountant: accountant.owner (read-only, free, revocable; inviting needs
 *   active access);
 * - Quebec: gstReturns FPZ-500 lines; French web app, mobile app and bot;
 * - lost phone: mobile keeps offline receipts on the phone until it syncs.
 */
export const ACCOUNT_FAQ_IDS = {
  cancel: "faq-cancel-subscription",
  trial: "faq-free-trial",
  switchPlan: "faq-switch-plan",
  dataLocation: "faq-data-location",
  exportDelete: "faq-export-delete-data",
  accountant: "faq-accountant-access",
  quebec: "faq-quebec-french",
  lostPhone: "faq-lost-phone",
} as const;

const caPrice = (id: "week" | "month" | "year") => formatPrice(getPlan("ca", id));

const accountQAs: QA[] = [
  {
    id: ACCOUNT_FAQ_IDS.cancel,
    q: "How do I cancel my ReceiptOne subscription?",
    a: "You can cancel anytime in the store that bills you: your App Store or Google Play subscription settings. There are no phone calls and no cancellation fees. Deleting your ReceiptOne account doesn't cancel the subscription. You keep full access until the end of the period you've paid for. After that, your account switches to limited mode: you can still view and edit your records, download saved reports and add receipts by hand, but scanning and other new records need an active subscription.",
  },
  {
    id: ACCOUNT_FAQ_IDS.trial,
    q: "Is ReceiptOne free to try, and how do I pay?",
    a: `Yes. Every new account starts with a ${TRIAL_DAYS}-day free trial as soon as you sign up, on the web or in the iPhone or Android app. We don't ask for a credit card or any other payment details to start it. To keep scanning receipts after that, subscribe in the ReceiptOne app for iPhone or Android: ${caPrice("week")} a week, ${caPrice("month")} a month or ${caPrice("year")} a year. Subscriptions are sold through the App Store and Google Play, not on our website or in the web app, and you manage yours in your store account settings. If your trial or subscription ends, your account switches to limited mode: you can still view and edit your records and add receipts by hand, but scanning and other new records need an active subscription.`,
    link: { to: "/ca#pricing", label: "Compare ReceiptOne plans and prices" },
  },
  {
    id: ACCOUNT_FAQ_IDS.switchPlan,
    q: "Can I switch between weekly, monthly and yearly plans?",
    a: "Yes. Change your plan in the store where you subscribed, in your App Store or Google Play subscription settings. You can't change it on our website or in the web app. The weekly, monthly and yearly plans include the same features, from receipt scanning to mileage tracking, so only the price and the billing period differ.",
    link: { to: "/ca#pricing", label: "See weekly, monthly and yearly prices" },
  },
  {
    id: ACCOUNT_FAQ_IDS.dataLocation,
    q: "Where is my data stored? Is it in Canada?",
    a: "Your data is not stored in Canada. It is stored and processed in the United States, on Google Cloud and Firebase: your account, receipt and mileage records in the nam5 multi-region (Iowa and South Carolina), your receipt images, PDFs and other files in Cloud Storage in the United States. Our servers run in us-central1 (Iowa). Google's AI, which reads your receipts, may use other Google regions, and some of our other service providers also process information outside Canada. Our Privacy Policy has the full list. You can download your reports and receipt files.",
    link: { to: "/privacy#section-6", label: "Data locations in our Privacy Policy" },
  },
  {
    id: ACCOUNT_FAQ_IDS.exportDelete,
    q: "How do I export my data or delete my ReceiptOne account?",
    a: "To export, open Reports in the web app and download a report as a PDF, a CSV or a ZIP archive with your receipt files. To delete your account and its data, go to Settings → Account → Danger zone and choose Delete account. Your receipts, expenses and other records are deleted within 7 days, unless we have to keep some longer for legal, tax or security reasons. Deletion can't be undone, so export first. Some infrastructure providers may keep hashed or cached copies for a limited period, typically up to 30 days, to prevent fraud and for security, before those copies are removed too.",
    link: {
      to: "https://app.receipt-one.com/delete-account",
      label: "What is deleted and what is kept",
      external: true,
    },
  },
  {
    id: ACCOUNT_FAQ_IDS.accountant,
    q: "Can my accountant see my receipts?",
    a: "Yes. Invite them under My accountant in the web app: your accountant gets free, read-only access to your reports and receipt photos, and can download PDF and CSV files and a ZIP of receipts. You choose what they see and can revoke access at any time. Sending an invite needs an active trial or subscription.",
    link: { to: "/ca/accountants", label: "How free accountant access works" },
  },
  {
    id: ACCOUNT_FAQ_IDS.quebec,
    q: "Does ReceiptOne work in Quebec, with QST and in French?",
    a: "Yes. ReceiptOne reads the GST and QST on your receipts and tracks them separately. The web app, the mobile app and the Telegram bot are available in French. If you're registered for both taxes, the GST/HST return worksheet adds the QST lines for Revenu Québec's FPZ-500. ReceiptOne doesn't file the return for you.",
    link: {
      to: "/articles/$slug",
      slug: "sales-tax-by-province-self-employed-canada",
      label: "Read the guide to sales tax by province",
    },
  },
  {
    id: ACCOUNT_FAQ_IDS.lostPhone,
    q: "What happens to my receipts if I lose my phone?",
    a: "They stay in your ReceiptOne account, not only on your phone. Receipts are saved in the cloud, so sign in on a new phone or in the web app to find your receipts, mileage and reports. The exception is a receipt added offline: it syncs when the phone reconnects, so it could be lost before then.",
  },
];

/** Shared FAQ list (used both for UI rendering and FAQPage JSON-LD). */
export const faqItems: QA[] = [
  {
    q: "How does receipt scanning work?",
    a: "Open the app, point your camera at any receipt, and tap. ReceiptOne reads the merchant name, date, total, and GST/HST/PST amounts automatically, and you can edit anything it reads wrongly. Paper receipts, photos, and PDF invoices all work. On a computer, add receipts in the web app: choose Add receipt → Choose from file and pick a JPG, PNG or PDF.",
    videos: [FAQ_VIDEOS["upload-receipt"], FAQ_VIDEOS["add-receipt-manual"]],
  },
  {
    q: "Does ReceiptOne calculate my tax refund?",
    a: "No, and we're upfront about that. ReceiptOne organizes your receipts, mileage, and home office expenses with the tax details the CRA asks for, such as GST/HST and PST, so your records are accurate and ready. Your actual refund depends on your full tax situation, which your accountant or tax software calculates.",
  },
  {
    q: "How much GST/HST can I claim back?",
    a: "The GST/HST reclaim tile on your dashboard adds up the GST/HST you can claim on your business receipts. QST, where it applies, is shown on its own line. The tax counts only if you've said in Settings that you're registered. If you're not, the tile shows $0 and the tax stays in your expenses. It's a working figure, not a guaranteed refund.",
  },
  {
    q: "Why is PST marked as non-refundable?",
    a: "Provincial sales tax (PST — charged in BC, Saskatchewan, and Manitoba) is generally not recoverable as an input tax credit the way GST/HST is. We flag it separately so your records are accurate when you file.",
  },
  {
    q: "What if my receipt has no tax?",
    a: "No problem. The receipt is still stored, dated, and categorized correctly. Tax fields simply show empty in your reports — which is accurate, since not every purchase is taxable.",
  },
  {
    q: "Can I export my expense reports?",
    a: "Yes. Export as PDF and CSV any time — formatted for your accountant, bookkeeper, or your own CRA filing. Your data, your format, no lock-in.",
  },
  {
    q: 'What does "Reimbursable" mean?',
    a: "Tag any expense as reimbursable when a client or employer should pay you back. Filter your reimbursables into a separate report and send it directly — no more digging through receipts at billing time.",
  },
  {
    q: "What's included in the paid plan?",
    a: "Every plan includes everything: unlimited receipt scanning (up to 300 scans a day and 120 an hour), bulk upload, forwarding of e-mail receipts, expense and mileage tracking, GST/HST/PST/QST tracking, CRA-ready expense reports in PDF and CSV, multi-device sync, in-app support, the iOS, Android and web apps, the Telegram bot for quick reports, home office expenses, the GST/HST return worksheet, the tax deadline calendar, and sending to QuickBooks, Xero and FreshBooks.",
  },
  {
    q: "Is ReceiptOne a tax filing service?",
    a: "No. ReceiptOne organizes your receipts and expenses so that filing — whether you do it yourself or hand off to an accountant — is fast, accurate, and stress-free. We don't file taxes on your behalf.",
  },
  {
    q: "How does mileage tracking work?",
    a: "Turn on trip tracking once and the mobile app records your work trips by GPS, in the background. Or add a trip by entering its start and end addresses, on mobile or web, and ReceiptOne calculates the route and distance via Google Maps. Either way the trip appears in your Mileage list. Tag each trip business or personal: only business trips go into your mileage log, your mileage report and your T2125 report, and personal trips stay in your Mileage list without counting toward any total. In Chart A of your T2125 report, the business-use percentage is your business kilometres divided by the total kilometres the vehicle was driven in the year, from its odometer readings at the start and end of the year. You enter these readings for each vehicle in the web app under Mileage → Vehicles. Line 9281 is the vehicle's expenses multiplied by that percentage; the per-kilometre value of a trip is not the T2125 amount.",
    videos: [FAQ_VIDEOS["add-trip"]],
  },
  {
    q: "What counts as CRA-acceptable mileage documentation?",
    a: "The CRA calls an accurate logbook kept for the whole year the best evidence of business use. For each business trip it lists the date, destination, purpose and kilometres driven, plus odometer readings at the start and end of the year. In ReceiptOne the mobile app records your trips by GPS once trip tracking is on, or you enter the start and end addresses; add a note on the purpose and the app saves the trip with its date and distance.",
    link: {
      to: "/articles/$slug",
      slug: "mileage-deduction-canada-freelancers",
      label: "Read the full mileage deduction guide",
    },
  },
  {
    q: "How is the home office deduction calculated?",
    a: "Based on the square footage of your workspace relative to your home's total finished square footage, applied to your home expenses under the CRA's business-use-of-home rules: rent or mortgage interest, home insurance, utilities (heat, electricity, water) and maintenance. The deduction can't create or increase a business loss. ReceiptOne applies that limit once you enter your gross income for the year, and carries the rest forward. Until then the home office is counted in full, and the dashboard tells you so.",
    videos: [FAQ_VIDEOS["home-office"]],
  },
  {
    q: "Can I claim both mileage and home office deductions?",
    a: "Yes. They're tracked independently in the app, and both flow into your T2125 report.",
  },
  {
    q: "Can I forward receipts by email?",
    a: "Yes. Every account gets its own receipt address. Forward an e-mail receipt to it and it waits in your review queue until you check it and save it with your other receipts.",
  },
  { ...telegramQA, id: "faq-telegram" },
  {
    q: "How long do I need to keep my receipts?",
    a: "The CRA requires business records, including receipts and logbooks, to be kept for at least six years from the end of the last tax year they relate to.",
  },
  {
    q: "What reports can I export for my T2125?",
    a: "From the ReceiptOne web app you can export a T2125 report, in PDF and CSV, laid out like CRA Form T2125, Statement of Business or Professional Activities: Part 1 identification, your expenses by Part 4 line, Part 7 business-use-of-home expenses, and Chart A, Motor vehicle expenses: business kilometres, total kilometres and business-use percentage. Chart A also lists the vehicle costs from your receipts, such as fuel, insurance and repairs, and works out the amount for line 9281 once you've entered the odometer readings. You can also export a mileage report, in PDF and CSV, listing your business trips in the year with their date, start and end addresses, purpose and distance. Both are working papers for you or your accountant; ReceiptOne does not file the form.",
    videos: [FAQ_VIDEOS.report],
  },
  {
    q: "How does automatic trip tracking work?",
    a: "Turn on automatic trip tracking in the ReceiptOne mobile app, or in the web app under Settings → Trip tracking; the setting applies on your phone at the next sync. Your phone then records your drives in the background, and each trip arrives as To review. Mark trips business or personal on your phone or in the web app under Mileage → To review, one at a time or a whole day at once. Saved places and routes you've driven before suggest a status, and if Apply rules automatically is on, that suggestion is applied to trips you haven't reviewed yet. You can limit tracking to your work hours or pause it. Only business trips go into your mileage log and your T2125 Chart A business kilometres; personal trips aren't counted.",
  },
  {
    q: "Can I upload many receipts at once?",
    a: "Yes. In the web app, go to Receipts → Bulk Upload and drag in images, PDFs or a ZIP archive. Each file is read separately.",
    videos: [FAQ_VIDEOS["upload-receipt"]],
  },
  {
    q: "What can the AI assistant do?",
    a: "The assistant is a chat in the ReceiptOne web app, and you can also reach it in the Telegram bot. It explains how ReceiptOne works and answers questions about your own records: spending by period or category, recoverable GST/HST, top merchants, mileage and business-use percentage, and your T2125 total. The numbers come from your data, calculated by the app. It doesn't edit receipts and doesn't decide whether an expense is deductible. It replies in English or French.",
  },
  {
    q: "Why doesn't my total include my car?",
    a: "Vehicle costs count once you enter a start and an end odometer reading for the car, in the web app under Mileage → Vehicles. ReceiptOne then applies your business-use percentage. Until you add the December 31 reading it uses the latest one, so the amount can still change.",
  },
  {
    q: "Can ReceiptOne match my bank statement to my receipts?",
    a: "Yes. In the web app, open Bank reconciliation and upload a statement as PDF, CSV, OFX, QFX or QBO. ReceiptOne suggests the receipt for each payment and shows which payments have none. It doesn't connect to your bank: you choose the file.",
  },
  {
    q: "Can I track equipment and depreciation?",
    a: "Yes. List your equipment and vehicles on the Assets page. ReceiptOne estimates the capital cost allowance (CCA) by class for line 9936 of your T2125. Have your accountant check it before you file.",
  },
  // Appended so the first three stay the same; faq.fr.ts carries both too.
  {
    q: "How do I change my language or province?",
    a: "In the web app, open Settings. A change to the interface language applies straight away. Your country and province decide which tax rules and categories apply, so set them before you add receipts. Trip tracking options are in Settings too.",
    videos: [FAQ_VIDEOS.settings],
  },
  {
    q: "Can I send my report to my accountant?",
    a: "Yes. In the web app, open the Annual Tax Report in Reports, choose Send to accountant and enter their e-mail address: ReceiptOne e-mails them the report as a PDF. Or invite them under My accountant for free, read-only access to your saved reports.",
    videos: [FAQ_VIDEOS.accountant],
  },
  // Appended so the first three stay the same; faq.fr.ts carries all three too.
  // GST/HST returns and Tax calendar are Canada-only portal features.
  {
    q: "Can ReceiptOne help with my GST/HST return?",
    a: "Yes, if you're registered for GST/HST. Set your registration in Settings, then open GST/HST returns and pick a reporting period: monthly, quarterly or annual. ReceiptOne fills line 106, your input tax credits, from your receipts and lists each receipt it claims with the supplier's GST/HST number. You enter your sales and the GST/HST you collected, and it calculates the GST34 lines through line 113A, your balance owing or refund. When QST applies, it adds the QST lines for Revenu Québec's FPZ-500, and it supports the Quick Method. Before you file, the Check before filing list flags issues such as a missing supplier GST/HST number. Export the return as a PDF or CSV, and mark it as filed once you've filed it. ReceiptOne doesn't file anything with the CRA or Revenu Québec. Starting a new return needs an active trial or subscription.",
  },
  {
    q: "Does ReceiptOne remind me about tax deadlines?",
    a: "Yes. The Tax calendar shows your CRA deadlines for the next 12 months, based on your GST/HST registration and filing frequency, your instalments and whether you're an individual. You can mark a deadline as done, open How to pay on canada.ca, add a deadline to Google Calendar, or download all upcoming deadlines as an .ics file. The ReceiptOne mobile app can also send you a reminder before each deadline once you turn reminders on.",
    link: { to: "/ca/tax-deadlines", label: "See all CRA deadlines" },
  },
  fileManagerQA,
  // Appended so the first three stay the same; faq.fr.ts carries all three too.
  ...accountingQAs,
  // Appended so the indexes below stay the same; faq.fr.ts carries all eight too.
  ...accountQAs,
];

/** US FAQ list — replaces CRA/GST/PST references with IRS/sales tax equivalents. */
export const faqItemsUS: QA[] = [
  {
    q: "How does receipt scanning work?",
    a: "Open the app, point your camera at any receipt, and tap. ReceiptOne reads the merchant name, date, total, and sales tax automatically, and you can edit anything it reads wrongly. Paper receipts, photos, and PDF invoices all work. On a computer, add receipts in the web app: choose Add receipt → Choose from file and pick a JPG, PNG or PDF.",
    videos: [FAQ_VIDEOS["upload-receipt"], FAQ_VIDEOS["add-receipt-manual"]],
  },
  {
    q: "Does ReceiptOne calculate my tax refund?",
    a: "No, and we're upfront about that. ReceiptOne captures the sales tax on your receipts so you have accurate records for your IRS return. Your actual refund depends on your full tax situation, which your accountant or tax software calculates.",
  },
  {
    q: 'What does "Estimated refundable taxes" mean?',
    a: "It's a running reference total of deductible expenses tracked on your receipts, useful for self-employed filers and 1099 contractors. It's not a guaranteed refund amount.",
  },
  {
    q: "How is sales tax handled?",
    a: "ReceiptOne reads and records the sales tax on each receipt. For business expenses, that tax becomes part of your deductible cost — we track it separately so your records are clean and accurate when you file.",
  },
  {
    q: "What if my receipt has no tax?",
    a: "No problem. The receipt is still stored, dated, and categorized correctly. Tax fields simply show empty in your reports — which is accurate, since not every purchase is taxable.",
  },
  {
    q: "Can I export my expense reports?",
    a: "Yes. Export as PDF and CSV any time — formatted for your accountant, bookkeeper, or your own IRS filing. Your data, your format, no lock-in.",
  },
  {
    q: 'What does "Reimbursable" mean?',
    a: "Tag any expense as reimbursable when a client or employer should pay you back. Filter your reimbursables into a separate report and send it directly — no more digging through receipts at billing time.",
  },
  {
    q: "What's included in the paid plan?",
    a: "Everything: unlimited receipt scanning (up to 300 scans a day, 120 an hour), automatic sales tax extraction, mileage tracking, bulk upload, multi-device sync, and PDF and CSV exports.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Your subscription is billed by the App Store or Google Play, so you cancel it in your App Store or Google Play subscription settings, with no phone calls and no cancellation fees. You keep full access until the end of the period you've paid for; after that your account switches to limited mode, so you can still view and edit your records and add receipts by hand, but scanning and other new records need an active subscription.",
  },
  {
    q: "Is ReceiptOne a tax filing service?",
    a: "No. ReceiptOne organizes your receipts and expenses so that filing — whether you do it yourself or hand off to an accountant — is fast, accurate, and stress-free. We don't file taxes on your behalf.",
  },
  telegramQA,
  {
    q: "How does mileage tracking work?",
    a: "Turn on trip tracking once and the mobile app records your work trips by GPS, in the background. Or add a trip by entering its start and end addresses, on mobile or web, and ReceiptOne calculates the route and distance via Google Maps. Tag each trip business or personal. Set your per-mile rate in settings and your mileage report multiplies your business miles by it, so check that rate against the IRS standard mileage rate for the period you drove. Your Schedule C report shows each car's business miles for the year and the car and truck expenses for line 9.",
  },
  {
    q: "What counts as IRS-acceptable mileage documentation?",
    a: "IRS Publication 463 asks you to record, at or near the time of each trip, the miles for each business use, the date, your business destination and the business purpose, plus your total miles for the year. In ReceiptOne the mobile app records your trips by GPS once trip tracking is on, or you enter the start and end addresses; add a note on the purpose and the app saves the trip with its date and distance. Enter your car's start- and end-of-year odometer readings in the web app under Mileage → Vehicles. They appear in your mileage report and give the business-use share if you use the actual-expense method. ReceiptOne doesn't fill in Schedule C Part IV, so copy your total miles from those readings when you complete it.",
    link: {
      to: "/us/articles/$slug",
      slug: "irs-mileage-rate-self-employed",
      label: "Read the IRS mileage rate guide",
    },
  },
  {
    q: "How is the home office deduction calculated?",
    a: "Enter your office's square footage, your home's total square footage and your home expenses, such as rent or mortgage interest, insurance, utilities and maintenance. ReceiptOne works out the IRS simplified method ($5 per square foot, up to 300 square feet) and the regular method (your business-use percentage of actual expenses, as on Form 8829), and shows which gives the larger deduction. The space must be used regularly and exclusively for your business.",
    link: {
      to: "/us/articles/$slug",
      slug: "home-office-deduction-form-8829-us",
      label: "Read the Form 8829 guide",
    },
  },
  {
    q: "Can I claim both mileage and home office deductions?",
    a: "Yes. They're tracked independently in the app, and both appear in your Schedule C report: your business miles with the car and truck expenses for line 9, and business use of your home on line 30.",
  },
  {
    q: "Where is my data stored?",
    a: "Your data is stored and processed on Firebase and Google Cloud in the United States: the database in the nam5 multi-region (Iowa and South Carolina), receipt images and files in Cloud Storage in the United States, and server-side processing in us-central1 (Iowa). Some of our service providers process information in other locations — see our Privacy Policy for the full list.",
    link: { to: "/privacy", label: "Read our Privacy Policy" },
  },
  {
    q: "What happens to my data if I delete my account?",
    a: "Your receipts, expenses, and other records are deleted when you delete your account, unless we're required to retain them longer for legal, tax, or security reasons. Some infrastructure providers may keep hashed or cached copies for a limited period (typically up to 30 days) for fraud-prevention and security purposes before those residual copies are removed.",
    link: { to: "/privacy", label: "Read our Privacy Policy" },
  },
  paymentQA,
  // Appended after paymentQA so the first three (shown on /us) stay the same.
  {
    q: "How does automatic trip tracking work?",
    a: "Turn on automatic trip tracking in the ReceiptOne mobile app, or in the web app under Settings → Trip tracking; the setting applies on your phone at the next sync. Your phone then records your drives in the background, and each trip arrives as To review. Mark trips business or personal on your phone or in the web app under Mileage → To review, one at a time or a whole day at once. Saved places and routes you've driven before suggest a status, and if Apply rules automatically is on, that suggestion is applied to trips you haven't reviewed yet. You can limit tracking to your work hours or pause it. Only business trips go into your mileage log and your Schedule C mileage; personal trips aren't counted.",
  },
  {
    q: "Can I upload many receipts at once?",
    a: "Yes. In the web app, go to Receipts → Bulk Upload and drag in images, PDFs or a ZIP archive. Each file is read separately.",
    videos: [FAQ_VIDEOS["upload-receipt"]],
  },
  {
    q: "What can the AI assistant do?",
    a: "The assistant is a chat in the ReceiptOne web app, and you can also reach it in the Telegram bot. It explains how ReceiptOne works and answers questions about your own records: spending by period or category, deductible totals, top merchants, mileage and business-use percentage, and your Schedule C total. The numbers come from your data, calculated by the app. It doesn't edit receipts and doesn't decide whether an expense is deductible. It replies in English or French.",
  },
  {
    q: "Can I forward receipts by email?",
    a: "Yes. Every account gets its own receipt address. Forward an email receipt to it and it waits in your review queue until you check it and save it with your other receipts.",
  },
  {
    q: "What reports can I export for my Schedule C?",
    a: "From the ReceiptOne web app you can export an annual tax report for Schedule C, as a PDF or CSV, and a mileage report. Both are working papers for you or your CPA; ReceiptOne does not file your return.",
  },
  // The portal stores a country but no US state, so this one says country only.
  {
    q: "How do I change my language or country?",
    a: "In the web app, open Settings. A change to the interface language applies straight away. Your country decides which tax rules and categories apply, so set it before you add receipts. Trip tracking options are in Settings too.",
  },
  {
    q: "Can I send my report to my accountant?",
    a: "Yes. In the web app, open the Annual Tax Report in Reports, choose Send to accountant and enter their email address: ReceiptOne emails them the report as a PDF. Or invite them under My accountant for free, read-only access to your saved reports.",
  },
  fileManagerQA,
];

/** FAQ questions grouped by category — used on the /faq help-center page. */
export const CATEGORIZED_FAQ: { category: string; items: QA[] }[] = [
  {
    category: "General",
    items: [
      faqItems[0],
      faqItems[4],
      faqItems[5],
      faqItems[6],
      faqItems[18],
      faqItems[19],
      faqItems[21],
      faqItems[23],
      faqItems[27],
    ],
  },
  {
    category: "Tax & CRA",
    items: [
      faqItems[1],
      faqItems[2],
      faqItems[3],
      faqItems[8],
      faqItems[15],
      faqItems[16],
      faqItems[22],
      faqItems[24],
      faqItems[25],
      faqItems[26],
      faqItems[36],
      faqItems[37],
    ],
  },
  {
    category: "Pricing & Plans",
    items: [faqItems[7], faqItems[32], faqItems[31], faqItems[33]],
  },
  {
    category: "Mileage & Home Office",
    items: [faqItems[9], faqItems[20], faqItems[17], faqItems[10], faqItems[11], faqItems[12]],
  },
  {
    category: "Integrations",
    items: [faqItems[28], faqItems[29], faqItems[30], faqItems[13], faqItems[14]],
  },
  {
    category: "Data & Security",
    items: [faqItems[34], faqItems[35], faqItems[38]],
  },
];

/** US FAQ questions grouped by category — used on the /us/faq help-center page. */
export const CATEGORIZED_FAQ_US: { category: string; items: QA[] }[] = [
  {
    category: "General",
    items: [
      faqItemsUS[0],
      faqItemsUS[4],
      faqItemsUS[5],
      faqItemsUS[6],
      faqItemsUS[19],
      faqItemsUS[20],
      faqItemsUS[23],
      faqItemsUS[25],
    ],
  },
  {
    category: "Tax & IRS",
    items: [
      faqItemsUS[1],
      faqItemsUS[2],
      faqItemsUS[3],
      faqItemsUS[9],
      faqItemsUS[22],
      faqItemsUS[24],
    ],
  },
  {
    category: "Pricing & Plans",
    items: [faqItemsUS[7], faqItemsUS[8], faqItemsUS[17]],
  },
  {
    category: "Integrations",
    items: [faqItemsUS[21], faqItemsUS[10]],
  },
  {
    category: "Mileage & Home Office",
    items: [faqItemsUS[11], faqItemsUS[18], faqItemsUS[12], faqItemsUS[13], faqItemsUS[14]],
  },
  {
    category: "Data & Security",
    items: [faqItemsUS[15], faqItemsUS[16]],
  },
];

/* ------------------------------ How-to video ------------------------------ */

/**
 * One how-to clip: native controls, no autoplay, muted (the clips have no
 * narration). width/height fix the 16:9 box before the poster arrives, so
 * opening an answer doesn't shift the layout.
 */
export function FaqVideoPlayer({ video }: { video: FaqVideo }) {
  return (
    <figure>
      <video
        controls
        playsInline
        muted
        preload="none"
        poster={video.poster}
        width={FAQ_VIDEO_WIDTH}
        height={FAQ_VIDEO_HEIGHT}
        aria-label={video.title}
        className="block aspect-video h-auto w-full rounded-card border border-hairline bg-ink-05"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <figcaption className="mt-1.5 font-sans text-sm text-ink-60">{video.title}</figcaption>
    </figure>
  );
}

/* ----------------------------- Accordion list ----------------------------- */

/**
 * FaqAccordion — standalone accordion list with stable, jitter-free interactions.
 *
 * ANIMATION STABILITY — what was changed and why:
 *
 * 1. REMOVED: hover:-translate-y-0.5 on the <li> card.
 *    The original hover effect physically lifted the entire card upward by 2px.
 *    Because all cards sit in a stacked list, this vertical shift caused the
 *    cards below to visually "jump" relative to the hovered one, making the
 *    whole list feel unstable. Replaced with a pure background-color tint
 *    (hover:bg-ink-05) which signals interactivity without moving anything.
 *
 * 2. REMOVED: transition-all on the <li> card.
 *    `transition-all` intercepts EVERY CSS property change, including any
 *    transform triggered during click/focus. Scoped to only the three properties
 *    that actually change: box-shadow, background-color, border-color.
 *    This prevents the browser from animating accidental transform side-effects.
 *
 * 3. REMOVED: scale-110 on the icon toggle button.
 *    When a question was clicked, the + icon scaled up 10% as it rotated to ×.
 *    That scale change altered the button's painted size and nudged the question
 *    text next to it, causing a visible horizontal "pop." The icon now only
 *    rotates (rotate-45) with no scale change — visually clear, physically stable.
 *
 * 4. REMOVED: -translate-y-1 / translate-y-0 on the answer <p>.
 *    The answer text had a CSS translate applied (-4px when closed, 0 when open)
 *    intended as a subtle entrance effect. In practice it caused a micro-bounce
 *    during the grid-rows expansion: the text started 4px above its final position
 *    and snapped into place, creating a jitter visible on slower devices. Removed
 *    entirely — the grid-rows height animation alone gives a clean reveal.
 *
 * 5. SCOPED: transition-[transform,background-color,color] on the icon.
 *    Previously transition-all, which animated every property including layout-
 *    affecting ones. Now only the properties that genuinely change are transitioned.
 *
 * 6. SCOPED: transition-[grid-template-rows,opacity] on the answer drawer.
 *    The drawer expands via grid-template-rows (0fr → 1fr) and fades via opacity.
 *    Those are the only two properties that change, so transition-all was narrowed
 *    to just these two. This prevents any accidental layout recalculations from
 *    being caught by a broader transition.
 *
 * Each instance manages its own open index (useState<number | null>) so multiple
 * FaqAccordion components on the same page (e.g. one per category on /faq) are
 * fully independent and do not interfere with each other.
 */
export function FaqAccordion({
  items,
  showVideos = true,
}: {
  items: QA[];
  /** The landing widget passes false: its pages stay video-free. */
  showVideos?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const us = isUsPath(useLocation().pathname);

  // A link to #<item id> opens that answer, on load and on in-page jumps.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = id ? items.findIndex((it) => it.id === id) : -1;
      if (i >= 0) setOpen(i);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items]);

  return (
    <ul className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li
            key={it.q}
            id={it.id}
            /*
             * transition-[box-shadow,background-color,border-color] — intentionally
             * narrow. We only animate the three visual properties that change on
             * hover/open. transform is excluded to prevent card-lift side effects.
             */
            className={`group ${it.id ? "scroll-mt-28 " : ""}rounded-card bg-white px-5 py-4 shadow-sm transition-[box-shadow,background-color,border-color] duration-200 hover:bg-ink-05 md:px-6 md:py-5 ${
              isOpen
                ? "shadow-[0_18px_40px_-18px_rgba(0,0,0,0.18)] ring-1 ring-ink-05"
                : "border border-hairline"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-body font-semibold text-ink md:text-body">
                {it.q}
              </span>
              <span
                /*
                 * rotate-45 only — no scale-110. Scale was removed because growing
                 * the icon pushed surrounding text sideways on click, causing a
                 * visible positional jump in the question row.
                 */
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-pill transition-[transform,background-color,color] duration-200 ${
                  isOpen
                    ? "rotate-45 bg-ink text-paper"
                    : "bg-ink-10 text-ink group-hover:bg-ink-20"
                }`}
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </button>
            <div
              // Closed answers stay in the HTML but leave the tab order and
              // the accessibility tree, so Tab never lands on a hidden link.
              inert={!us && !isOpen}
              /*
               * Height animation via grid-template-rows (0fr → 1fr) is the most
               * performant collapse technique: it avoids height:auto transitions
               * (which require JS measurement) and doesn't trigger layout reflow
               * in surrounding list items. overflow-hidden on the child <p> clips
               * content cleanly at grid-rows-[0fr] without needing clip-path.
               * transition-[grid-template-rows,opacity] is scoped to exactly the
               * two properties that change — nothing else is animated.
               */
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
              }`}
            >
              {/*
               * overflow-hidden is required on this <p> so that at grid-rows-[0fr]
               * the text is invisible (clipped to zero height) rather than leaking
               * outside the collapsed grid row. No transform applied — the old
               * -translate-y-1 entrance effect was removed because it caused a
               * vertical micro-bounce during the expand animation.
               */}
              <div className="min-h-0 overflow-hidden">
                <p className="font-display text-sm text-ink-60 md:text-body">
                  {it.a}
                  {it.link && (
                    <>
                      {" "}
                      {!it.link.external && it.link.to.includes("#") ? (
                        <a
                          href={it.link.to}
                          data-no-anim
                          className="font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4"
                        >
                          {it.link.label}
                        </a>
                      ) : it.link.external ? (
                        <a
                          href={it.link.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-no-anim
                          className="font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4"
                        >
                          {it.link.label}
                        </a>
                      ) : (
                        <Link
                          to={it.link.to as any}
                          params={it.link.slug ? ({ slug: it.link.slug } as any) : undefined}
                          hrefLang={it.link.en ? "en" : undefined}
                          data-no-anim
                          className="font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4"
                        >
                          {it.link.label}
                        </Link>
                      )}
                    </>
                  )}
                </p>
                {/*
                 * Mounted only while open, so a closed item fetches neither the
                 * poster nor the clip; preload="none" keeps the mp4 off the wire
                 * until the user presses play.
                 */}
                {showVideos && isOpen && it.videos?.length ? (
                  <div className="mt-3 space-y-3">
                    {it.videos.slice(0, 2).map((v) => (
                      <FaqVideoPlayer key={v.id} video={v} />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ----------------------------- Homepage widget ---------------------------- */

/** How many questions the landing-page widget shows. */
export const FAQ_LANDING_LIMIT = 3;

/**
 * The questions the landing-page widget renders. The landing FAQPage JSON-LD
 * uses this too, so its structured data lists only questions visible on the page.
 */
export function landingFaqItems(items: QA[]): QA[] {
  return items.slice(0, FAQ_LANDING_LIMIT);
}

/** The accounting-integration answers of a list (CA or FR), in ACCOUNTING_FAQ_IDS order. */
export function accountingFaqItems(items: QA[]): QA[] {
  return ACCOUNTING_FAQ_IDS.map((id) => items.find((it) => it.id === id)!);
}

/** The account and data answers the landing pages show (CA or FR list); the rest are on /faq. */
export function accountFaqItems(items: QA[]): QA[] {
  const { trial, cancel, accountant, lostPhone, quebec } = ACCOUNT_FAQ_IDS;
  return [trial, cancel, accountant, lostPhone, quebec].map((id) =>
    items.find((it) => it.id === id)!,
  );
}

type FaqGroup = { category: string; items: QA[] };

function LabelledGroup({ group }: { group: FaqGroup }) {
  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-block rounded-pill bg-ink px-3 py-1 eyebrow text-paper">
          {group.category}
        </span>
        <div className="h-px flex-1 bg-ink-05" aria-hidden />
      </div>
      <FaqAccordion items={group.items} showVideos={false} />
    </>
  );
}

/**
 * Landing-page FAQ section. Shows `limit` items (default FAQ_LANDING_LIMIT) with a link
 * to the full /faq help-center page. `firstGroup` goes above them and `groups` below, each
 * under its own label (Account & Data first and Integrations last on /ca and /fr). The page's
 * FAQPage JSON-LD must list the same questions in the same order.
 */
export function Faq({
  items = faqItems,
  limit = FAQ_LANDING_LIMIT,
  helpCenterPath = "/faq",
  itemsCategory,
  firstGroup,
  groups = [],
}: {
  items?: QA[];
  limit?: number;
  helpCenterPath?: string;
  /** Label above `items`, in the style of the groups (/ca and /fr). */
  itemsCategory?: string;
  firstGroup?: FaqGroup;
  groups?: FaqGroup[];
} = {}) {
  const displayed = items.slice(0, limit);
  const fr = useLang() === "fr";

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[760px] scroll-mt-28 px-4 pt-4 pb-10 sm:px-6 md:pt-6 md:pb-14"
    >
      {/* Header */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-ink">
          {fr ? "Tout ce qu'il faut savoir" : "Everything you need to know"}
        </h2>
      </div>

      {firstGroup && (
        <>
          <LabelledGroup group={firstGroup} />
          <div className="mt-6" />
        </>
      )}

      {/* Accordion */}
      {itemsCategory ? (
        <LabelledGroup group={{ category: itemsCategory, items: displayed }} />
      ) : (
        <FaqAccordion items={displayed} showVideos={false} />
      )}

      {groups.map((g) => (
        <div key={g.category} className="mt-6">
          <LabelledGroup group={g} />
        </div>
      ))}

      {/* Help center link */}
      <div className="mt-6 text-center">
        <Link
          to={helpCenterPath as any}
          className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-ink-60 transition-colors duration-200 hover:text-ink"
        >
          {fr
            ? "Voir toutes les questions dans notre Centre d'aide"
            : "See all help articles in our Help Center"}
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
