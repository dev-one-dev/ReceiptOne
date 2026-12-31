import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BulletList,
  DataTable,
  PrivacyDocument,
  Section,
  SubSection,
  type PrivacySectionMeta,
} from "@/components/site/legal/PrivacyDocument";
import type { SummaryItem } from "@/components/site/legal/shared";
import { pageSEO, breadcrumbJsonLd, regionHreflang } from "@/lib/seo";
import { openConsentSettings } from "@/lib/consent";

/* ----------------------------- Section catalog ---------------------------- */

/**
 * Lightweight catalog so the TOC, accordion, region filtering, and Print
 * features work without restructuring the inline section text below.
 * `region` flags subsections that apply only to one jurisdiction.
 * The French twin (routes/fr/privacy.tsx) keeps the same numbering.
 */
const SECTIONS: PrivacySectionMeta[] = [
  { number: "1", title: "Scope" },
  {
    number: "2",
    title: "Information We Collect",
    subsections: [
      { id: "2.1", title: "2.1 Information You Provide Directly" },
      { id: "2.2", title: "2.2 Receipt, Expense, and Tax-Related Data" },
      { id: "2.3", title: "2.3 Payment Information" },
      { id: "2.4", title: "2.4 Automatically Collected Information" },
      { id: "2.5", title: "2.5 Device Permissions" },
      { id: "2.6", title: "2.6 Location Information and Background Location" },
      {
        id: "2.7",
        title: "2.7 Categories of Personal Information for California Residents",
        region: "us",
      },
      { id: "2.8", title: "2.8 Connected Mailboxes (Gmail and Outlook)" },
      { id: "2.9", title: "2.9 Phone and Watch Payments (Notification Access)" },
    ],
  },
  { number: "3", title: "How We Use Personal Information" },
  { number: "4", title: "AI-Assisted and Automated Processing" },
  { number: "5", title: "How We Share Personal Information" },
  { number: "6", title: "International and Cross-Border Processing" },
  { number: "7", title: "Data Retention" },
  {
    number: "8",
    title: "Your Privacy Rights",
    subsections: [
      { id: "8.1", title: "8.1 Canada (PIPEDA and Quebec Law 25)", region: "ca" },
      { id: "8.2", title: "8.2 United States (California and other states)", region: "us" },
      { id: "8.3", title: "8.3 How to Submit Requests" },
      { id: "8.4", title: "8.4 Verification and Appeals" },
      { id: "8.5", title: "8.5 Account Deletion" },
    ],
  },
  {
    number: "9",
    title: "Consent",
    subsections: [
      { id: "9.1", title: "9.1 General Consent" },
      {
        id: "9.2",
        title: "9.2 Express Consent for Quebec Residents and Sensitive Information",
        region: "ca",
      },
      { id: "9.3", title: "9.3 Withdrawal of Consent" },
    ],
  },
  { number: "10", title: "Security Safeguards" },
  { number: "11", title: "Children's Privacy" },
  { number: "12", title: "Changes to This Privacy Policy" },
  { number: "13", title: "Contact Information" },
];

const PRIVACY_SUMMARY: SummaryItem[] = [
  {
    title: "What we collect",
    body: "Account info, receipts/expenses you upload, OCR-extracted data, bank statements you upload, records from the bank, accounting, or investment services you choose to connect, your name and email address in Google Drive or Dropbox if you connect one, card payments made with your phone or watch if you turn that on (on Android, read from the notifications of your wallet apps), device location while you record a trip, device & usage diagnostics, and limited subscription metadata from Apple/Google.",
  },
  {
    title: "Location",
    body: "Collected only while a trip is recording, including in the background, and used only for your mileage records. Never sold or used for advertising.",
  },
  {
    title: "How we use it",
    body: "To run the Services, process receipts via OCR/AI, generate reports, secure accounts, and comply with the law. No selling of personal info.",
  },
  {
    title: "AI processing",
    body: "OCR and AI-assisted features, run on Google's AI services, extract and classify data on your behalf. You can review and correct outputs. From version 1.0.3, the mobile app asks for your permission before it sends a receipt to these services.",
  },
  {
    title: "Sharing",
    body: "Limited to the service providers listed in Section 5 (hosting, AI processing, maps, subscriptions, email, messaging), most of them in the United States, the services you choose to connect (Plaid, QuickBooks, Xero, FreshBooks, SnapTrade, Google Drive, Dropbox), web addresses you add as webhooks, an accountant you invite, and legal/compliance disclosures when required.",
  },
  {
    title: "Account deletion",
    body: "Delete your account in the app (Profile → Edit profile → Delete account) or on the web. Your account and its data are deleted within 7 days. Store subscriptions must be cancelled separately.",
  },
  {
    title: "Your rights",
    body: "Access, correction, deletion, portability, and the right to withdraw consent. Submit requests to support@receipt-one.com.",
    region: "all",
  },
  {
    title: "Quebec & PIPEDA rights",
    body: "Includes data portability, the right to be informed of automated decisions, and the right to file a complaint with the OPC or CAI.",
    region: "ca",
  },
  {
    title: "California (CCPA/CPRA)",
    body: "Right to know, delete, correct, and limit use of sensitive personal info. We do not sell or share for cross-context advertising.",
    region: "us",
  },
  {
    title: "Retention & security",
    body: "Retained only as long as needed for the Services and legal obligations. Encrypted in transit and at rest with access controls.",
  },
  {
    title: "Contact",
    body: "Privacy Officer, Flutter Horizon: support@receipt-one.com or the contact form at receipt-one.com/contact.",
  },
];

export const Route = createFileRoute("/privacy")({
  head: () => {
    const seo = pageSEO({
      path: "/privacy",
      hreflang: regionHreflang("/privacy"),
      title: "Privacy Policy | ReceiptOne",
      description:
        "Learn how ReceiptOne collects, uses, protects, and manages personal information for users in the United States and Canada.",
      ogTitle: "Privacy Policy | ReceiptOne",
      ogDescription:
        "How ReceiptOne collects, uses, discloses, stores, and protects personal information for users in the United States and Canada.",
    });
    return {
      meta: seo.meta,
      links: seo.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/ca" },
              { name: "Privacy Policy", path: "/privacy" },
            ]),
          ),
        },
      ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PrivacyDocument
      lang="en"
      storageKey="legal:privacy"
      sections={SECTIONS}
      summary={PRIVACY_SUMMARY}
      header={
        <>
          <p className="text-sm font-medium text-muted-foreground">
            Last updated: December 31, 2026
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-normal sm:text-5xl">
            ReceiptOne — Privacy Policy
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
            <p>
              This Privacy Policy explains how Flutter Horizon, a sole proprietorship registered in
              British Columbia, Canada, which operates the ReceiptOne service
              (&quot;ReceiptOne,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;),
              collects, uses, discloses, stores, and protects personal information when you use the
              ReceiptOne mobile applications (iOS and Android), the ReceiptOne web application, and
              related services (collectively, the &quot;Services&quot;).
            </p>
            <p>
              ReceiptOne is designed for self-employed individuals, contractors, and small
              businesses.
            </p>
            <p>
              This Privacy Policy is intended to comply with applicable privacy laws in Canada and
              the United States, including:
            </p>
            <BulletList
              items={[
                "The Personal Information Protection and Electronic Documents Act (PIPEDA) (Canada, federal)",
                "Quebec's Law 25 (amending the Act respecting the protection of personal information in the private sector) (Quebec, Canada)",
                "The California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA) (California, USA)",
                "Other applicable U.S. state privacy laws (Colorado, Connecticut, Utah, Virginia, and others)",
              ]}
            />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            <strong className="text-foreground">Privacy requests and questions:</strong>{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="mailto:support@receipt-one.com"
            >
              support@receipt-one.com
            </a>
          </p>
        </>
      }
    >
      <Section number="1" title="Scope">
        <p>
          This Privacy Policy applies to personal information collected through the Services,
          including when you:
        </p>
        <BulletList
          items={[
            "Create an account",
            "Upload receipts, invoices, or other documents",
            "Record or enter mileage trips",
            "Use reporting, analytics, or tax configuration features",
            "Contact support",
            "Otherwise interact with the Services",
          ]}
        />
      </Section>

      <Section number="2" title="Information We Collect">
        <SubSection title="2.1 Information You Provide Directly">
          <BulletList
            items={[
              "Name",
              "Email address",
              "Account credentials, or the name and email address shared by Apple or Google when you choose Sign in with Apple or Sign in with Google",
              'Optional profile details, such as gender (with a "prefer not to say" option) and a profile photo',
              "Optional business details for the T2125 statement (Canada), such as your Social Insurance Number (SIN), business name and address, business number, industry code, and gross income",
              "Subscription and billing status information received from app store platforms (Apple App Store, Google Play Store)",
              "App preferences and settings",
              "Country, province/state, and other configuration data relevant to tax logic and reporting",
              "Support requests and communications you send to us",
              "Your conversations with the AI assistant, in the web app or through the Telegram bot",
            ]}
          />
        </SubSection>

        <SubSection title="2.2 Receipt, Expense, and Tax-Related Data">
          <p>
            To provide expense tracking, organization, and reporting functionality, we may collect
            and process:
          </p>
          <BulletList
            items={[
              "Images of receipts and documents uploaded by you",
              "Data extracted from receipts or documents using OCR, such as merchant name, transaction date, amount, taxes, and currency",
              "Manually entered expenses and related notes",
              "Mileage and trip records, including vehicles, saved places, and trip start and end points, addresses, distance, and a simplified route",
              "Precise location while a trip is recording (see Section 2.6): the detailed GPS points recorded during a trip stay on your device, and we store the trip details listed above",
              "Emails with receipts that you or your senders forward to your personal ReceiptOne receipt address, and their attachments",
              "Bank or card statements you upload (PDF, CSV, OFX, QFX, or QBO files) and the transactions read from them",
              "Investment records for Canadian tax reporting, if you use that section: the transactions you enter or import from a file exported from your broker",
              "If you connect a bank account through Plaid, a brokerage account through SnapTrade, or your books in QuickBooks Online, Xero, or FreshBooks: the information we receive from that service, listed in Section 5",
              "If you connect Google Drive or Dropbox: your name and email address there, and the folder you choose for copies of your receipt files (see Section 5)",
              "If you turn on phone and watch payments in the mobile app: the details of the card payments you make with your phone or watch, listed in Section 2.9",
              "Home office information, such as square footage, allocation percentages, and related expense inputs",
              "Tax-related forms, reports, or documents that you upload or generate through the Services",
            ]}
          />
          <p>
            <strong>Sensitive personal information:</strong> Receipt images, expense records, and
            uploaded documents may contain financial information and other sensitive business
            information. We process this information only as reasonably necessary to provide,
            secure, maintain, and improve the Services and for other purposes described in this
            Privacy Policy.
          </p>
        </SubSection>

        <SubSection title="2.3 Payment Information">
          <p>
            ReceiptOne does not collect or store full payment card numbers through the mobile
            application. If you turn on phone and watch payments, the app saves the card&apos;s name
            and last four digits as your wallet app shows them (see Section 2.9).
          </p>
          <p>
            Payments for mobile subscriptions are processed by third-party platforms such as Apple
            App Store and Google Play Store. We receive limited subscription metadata from those
            platforms, such as:
          </p>
          <BulletList
            items={[
              "Plan type",
              "Renewal status",
              "Country",
              "Transaction identifiers",
              "Subscription status",
            ]}
          />
          <p>
            If additional web billing or payment processors are introduced in the future, this
            Privacy Policy will be updated accordingly.
          </p>
        </SubSection>

        <SubSection title="2.4 Automatically Collected Information">
          <BulletList
            items={[
              "Device type, operating system, and app version",
              "IP address and approximate location derived from IP address",
              "Usage, interaction, and feature activity data",
              "Diagnostics and performance information (such as app start time, network latency, and device model) collected through Firebase Performance Monitoring, and app instance identifiers used by Firebase Performance Monitoring and Remote Config",
              "A push token, if your version of the mobile app can show expense alerts on your phone: an identifier of the app on your device, created by Firebase Cloud Messaging (Google) and, on an iPhone or iPad, by the Apple Push Notification service. The app can get one from these services each time it opens, on an iPhone or iPad even before you sign in. While you are signed in, we store it with your account identifier, your platform (iOS or Android), the app version, and the date the app last sent it, and use it only to send expense alerts to your device",
              "Crash reports that Apple or Google may provide to us through their developer consoles (we do not use a separate crash reporting SDK or advertising SDKs)",
              "Security and log information necessary to detect misuse, fraud, or service errors",
            ]}
          />
          <p>
            <strong>On our website (receipt-one.com) — cookies and similar technologies:</strong>{" "}
            analytics and campaign cookies are used only if you accept them in our cookie banner.
            Until you accept, nothing is sent to Google Analytics. You can change your choice at any
            time with the &quot;Cookie settings&quot; link in the website footer or{" "}
            <button
              type="button"
              onClick={openConsentSettings}
              className="font-medium text-foreground underline underline-offset-4"
            >
              here
            </button>
            . Cookies on receipt-one.com may be shared with app.receipt-one.com, our web app. The
            website uses:
          </p>
          <BulletList
            items={[
              'An essential first-party cookie named "ro_consent", which stores your cookie choice ("granted" or "denied"), and its companion "ro_consent_v", which stores the version of the cookie notice you answered, both for 12 months so we don\'t ask again on every visit.',
              'A first-party cookie named "ro_attr", set only after you choose "Accept all" in our cookie banner, if you arrived from a link that carries ad campaign parameters (such as utm_source, utm_campaign, or click IDs like gclid), which stores those parameters, the page you landed on, and the time for 90 days, so we know which campaign brought a visitor and can credit it if you sign up. If you later decline, we remove this cookie.',
              'Google Analytics cookies named "_ga" and "_ga_<ID>", set only after you accept analytics cookies. Google Analytics (Google LLC) receives your IP address, browser and device information, the pages you view on receipt-one.com and in our web app, the buttons you click (such as sign-up or app-store links), and whether and how you sign up, and we use it to measure visits to the website and the web app. These cookies last up to 2 years; some browsers shorten this. If you later decline, we remove these cookies and Google Analytics stops collecting.',
              "Google reCAPTCHA v3, through Firebase App Check, when you use our contact form, to protect it from automated abuse. reCAPTCHA collects your IP address, browser and device information, and interaction signals, and may set Google cookies.",
              "Google Fonts, on our website and in our web app. The fonts load from Google before you make any cookie choice. Google receives your IP address and browser information, and no cookie is set.",
              'A first-party cookie named "ro_referral", set only when you open a referral link (receipt-one.com/r/...), whatever you choose in our cookie banner. It stores the referral code for 30 days and is used only to credit the referral if you sign up.',
              "Local storage in your browser to remember interface preferences, such as which sections of our legal pages you expanded. This information stays on your device.",
            ]}
          />
          <p>
            <strong>In our web app (app.receipt-one.com) — PostHog:</strong> only after you choose
            &quot;Accept all&quot;, here or in the web app, we use PostHog (PostHog, Inc.) to see
            how the web app is used and to receive error reports. PostHog receives a random
            identifier or, when you are signed in, your ReceiptOne account identifier; the type of
            page you open (for example, &quot;receipts&quot;), not its address; actions you
            complete, such as signing up, adding a receipt, or exporting a report; your browser,
            operating system, and device type; and technical error details with the app version,
            after emails, links, and numbers are removed from error messages. It does not receive
            the contents of your receipts, amounts, or your email address. Your IP address is used
            to deliver the data and is not stored with it. PostHog sets no cookies in your browser
            and stores the data in the United States. To withdraw your consent, choose
            &quot;Essential only&quot; in the web app under Settings, &quot;Cookie settings&quot;,
            with the &quot;Cookie settings&quot; link on its log-in and sign-up pages, or{" "}
            <button
              type="button"
              onClick={openConsentSettings}
              className="font-medium text-foreground underline underline-offset-4"
            >
              here
            </button>
            ; the web app then stops sending data to PostHog.
          </p>
          <p>
            <strong>In our web app — storage in your browser:</strong> the web app also stores your
            language (12 months), your sign-in, your display preferences, and a copy of your account
            data, so it can work offline, in your browser. That copy is deleted when you sign out,
            except for any changes not yet saved online, which may stay in your browser until you
            sign in again. After you choose &quot;Accept all&quot;, it keeps the campaign and the
            first page you opened until you close the tab.
          </p>
        </SubSection>

        <SubSection title="2.5 Device Permissions">
          <DataTable
            headers={["Permission", "Purpose", "Can be revoked?"]}
            rows={[
              ["Camera", "Capture receipt or document images when you initiate a scan", "Yes"],
              [
                "Photo Library / Storage",
                "Select files or images that you choose to upload",
                "Yes",
              ],
              [
                "Notifications",
                "Show service-related reminders, alerts, and trip tracking status",
                "Yes",
              ],
              [
                "Notification access (Android only, optional)",
                "Find the card payments in the notifications of Google Wallet, Google Play services, and Samsung Wallet, and add them to your review queue; notifications of other apps are ignored (see Section 2.9)",
                "Yes",
              ],
              [
                "Location (while using the app)",
                "Record a trip you start and look up trip addresses (see Section 2.6)",
                "Yes",
              ],
              [
                'Background location ("Allow all the time" on Android, "Always" on iOS)',
                "Keep recording a trip you started while the app is in the background or closed (see Section 2.6)",
                "Yes",
              ],
              [
                "Physical activity / Motion",
                "Detect when you start and stop driving so automatic trips begin and end on their own (activity data stays on your device)",
                "Yes",
              ],
            ]}
          />
          <p>
            You may revoke device permissions through your device settings. If you do so, certain
            features may be limited or unavailable.
          </p>
          <p>
            If you refuse notifications for the app, or turn them off, only in your device settings,
            expense alerts are still sent to your device, which does not show them. To stop sending
            them there, turn off notifications on your phone in the expense alert settings, in the
            mobile app or the web app.
          </p>
        </SubSection>

        <SubSection title="2.6 Location Information and Background Location">
          <p>
            The ReceiptOne mobile app can record a business trip using your device&apos;s location
            so that your mileage log shows the route and distance driven.
          </p>
          <p>
            <strong>What we collect:</strong> while a trip is recording, the app collects your
            device&apos;s precise location (latitude and longitude) with the time of each reading,
            and calculates the trip&apos;s distance from it. We also store the start and end
            addresses and the purpose note saved with the trip.
          </p>
          <p>
            <strong>Collection in the background:</strong> When you turn on trip tracking in the
            mobile app, we collect your device&apos;s location in the background to record your
            trips, either at all times or during the schedule you choose. The app shows a
            notification on your device while a trip is recording.
          </p>
          <p>
            <strong>Why we collect it:</strong> only to create your mileage records, namely the
            trip&apos;s route, distance, and date in your logbook and the business-use figures and
            mileage reports built from it.
          </p>
          <p>
            <strong>What we do not do:</strong> we do not sell location data, use it for advertising
            or to build advertising profiles, or share it with data brokers. It is shared only with
            the service providers that store it and calculate routes and distances on our behalf
            (Google Cloud / Firebase and Google Maps Platform; see Section 5).
          </p>
          <p>
            <strong>How to turn it off:</strong> You can pause trip tracking or turn it off at any
            time in the app&apos;s trip settings, and you can withdraw location permission at any
            time in your device&apos;s settings. When trip tracking is off or paused, we do not
            collect location for trips. To stop background collection altogether, change
            ReceiptOne&apos;s location permission in your device settings (Android: Settings → Apps
            → ReceiptOne → Permissions → Location; iOS: Settings → ReceiptOne → Location) to
            &quot;Allow only while using the app&quot;, &quot;While Using the App&quot;, or
            &quot;Don&apos;t allow&quot;. You can still enter trips manually by typing the start and
            end addresses.
          </p>
          <p>
            <strong>How long we keep it:</strong> location data recorded for a trip is stored with
            that trip and kept until you delete the trip or your account, subject to the retention
            rules in Section 7.
          </p>
        </SubSection>

        <SubSection title="2.7 Categories of Personal Information for California Residents">
          <p>
            For purposes of the CCPA/CPRA, we may collect the following categories of personal
            information:
          </p>
          <DataTable
            headers={["Category", "Examples"]}
            rows={[
              [
                "Identifiers",
                "Name, email address, account identifiers, device-related identifiers",
              ],
              ["Customer records", "Subscription status, service history"],
              ["Commercial information", "Transaction metadata, subscription plan details"],
              ["Internet activity", "App usage, diagnostics, interaction data"],
              ["Approximate geolocation", "Derived from IP address"],
              [
                "Sensitive personal information",
                "Financial or expense-related information contained in receipts, reports, uploaded documents, card payments added from your phone or watch, and bank or investment records you upload or import; precise geolocation recorded while a trip you started is recording; Social Insurance Number (only if you enter it)",
              ],
            ]}
          />
          <p>
            We do not use sensitive personal information to infer characteristics about individuals.
            We use it only for limited purposes reasonably necessary to provide the Services,
            maintain security, detect errors or fraud, comply with law, and perform other permitted
            business purposes.
          </p>
        </SubSection>

        <SubSection title="2.8 Connected Mailboxes (Gmail and Outlook)">
          <p>
            Connecting a mailbox is optional. If you connect a Gmail mailbox or, where available, an
            Outlook mailbox, ReceiptOne gets read-only access to it. We cannot send, change, or
            delete your email.
          </p>
          <p>
            <strong>What we read:</strong> only the emails of the period you choose, and only to
            find receipts and invoices.
          </p>
          <p>
            <strong>What we keep:</strong> from a connected mailbox we keep the items below, each
            for the time shown.
          </p>
          <BulletList
            items={[
              "The receipts and invoices we find. Each document (an attachment, or the text of the email saved as a PDF) is placed in your review queue with the details and the text read from it, its file name, and the sender, subject, and date of the email. It stays there until you save it as a receipt or delete it; a receipt you save stays in your account until you delete it.",
              'A full copy of each email that our filters pick out as a possible receipt, whether or not it turns out to be a receipt. For 7 days the copy can be read again at your request. A clean-up that runs once a day then deletes it, so it is gone 7 to 8 days after the email was picked, or as soon as you disconnect the mailbox. An email larger than 25 MB, or one that was already seen, is not copied, read, or logged; only the technical record and the "seen before" record, described below, are kept for it.',
              "A log entry for each picked email: the sender's name and address (for a forwarded message, also the original sender's), the subject, the date, the size of the email, the names, types, and sizes of its attachments, your mailbox's address, the message's identifier, the result of the sender authenticity check, the filter's score, the AI model's verdict, and what became of the email. If the email is judged not to be a receipt (or repeats a message already handled, or has no document we can read), the log entry is deleted 7 days after that decision. In every other case (a receipt was found, or the email could not be read or was refused: for example a processing error, no room left in your storage, a sender you blocked, or a failed sender check), the log entry is kept for up to 90 days from the day the email was picked.",
              "A technical record of each picked message, with no sender, subject, or text: the message's date, the filter's score and the names of the filter rules it matched, the result, your answer if you tell us that a document is or is not a receipt, and, while a message waits its turn to be read or could not be fetched, the identifier your mail service gives it. Kept for 90 days, or until you disconnect the mailbox.",
              "A \"seen before\" record, so that the same message is not read twice, including when it also reaches us through your ReceiptOne receipt address. It holds no sender, subject, or text: only fingerprints (one-way codes that cannot be turned back into the original) calculated from the message's identifier and from its sender's address, subject, and date, and the time the record was made. Kept for 775 days (about 25 months).",
              "A record of each scan: when it ran, how it ended, and how many emails were looked at, set aside, picked, and found to be receipts. Kept for 90 days, or until you disconnect the mailbox.",
              "While the mailbox is connected: its address, your settings for it, running totals of the emails looked at, picked, and found, the place where the next scan continues, and, for the day of its latest scan, how many emails were picked per sender domain, with the domain stored only as a fingerprint.",
              "Sender rules you create (an address or a domain to block or to always import), until you delete them, and a note that your account has connected a mailbox, with the date, until your account is deleted.",
            ]}
          />
          <p>
            Emails that the filters set aside are not saved: we record no sender, subject, text, or
            identifier of them, and only count them in the scan&apos;s totals. Deletion at the end
            of a period above is automatic but not instant: it usually completes within a day after
            the period ends. Deleting your ReceiptOne account deletes everything listed above
            (Section 8.5); the counters that enforce our daily limits on emails read for your
            account hold numbers only and are kept as that section describes.
          </p>
          <p>
            <strong>How it is processed:</strong> automated filters and an AI model running on
            Google Cloud (see Sections 4 and 5) decide whether an email is a receipt and read its
            fields. Nothing from your mailbox is sold, used for advertising, or used to train AI
            models.
          </p>
          <p>
            <strong>Webhooks:</strong> if you add a webhook in the web app, documents found in your
            mailbox are among those it can send to the web address you enter (see
            &quot;Webhooks&quot; in Section 5). The sender&apos;s address, the message&apos;s
            identifier, and your mailbox&apos;s address are sent only if you turn on that option for
            the webhook. If you turn on file links and a receipt was the text of an email, the
            linked file also shows that text and its sender.
          </p>
          <p>
            <strong>Cloud sync:</strong> if you connect Google Drive or Dropbox, receipts found in
            your mailbox are among those copied to your folder, once you save them (see &quot;Cloud
            sync&quot; in Section 5). If a receipt was the text of an email, the copy also shows
            that text and the email&apos;s subject, sender, and date.
          </p>
          <p>
            <strong>Expense alerts:</strong> receipts found in your mailbox are checked like the
            others. An alert about one of them that we send to your phone, by email, or through
            Telegram says only what kind of alert it is, without the merchant, the amount, or the
            date. You see the details only in ReceiptOne.
          </p>
          <p>
            <strong>Access keys:</strong> the keys that let us read your mailbox are stored
            encrypted on our servers and never reach your browser or phone.
          </p>
          <p>
            <strong>Disconnecting:</strong> you can disconnect a mailbox at any time in the
            ReceiptOne web application. ReceiptOne then stops reading it and deletes its access
            keys, its address and settings, the copies of emails from it that are still being kept,
            the technical records of its messages, and the records of its scans. Receipts already
            found stay in your account. The log entries and the &quot;seen before&quot; records
            described above are not deleted when you disconnect: they are deleted when their time
            runs out, or when you delete your account. Your sender rules stay until you delete them.
            You can also remove ReceiptOne&apos;s permission in your Google or Microsoft account.
          </p>
          <p>
            ReceiptOne&apos;s use and transfer to any other app of information received from Google
            APIs will adhere to the{" "}
            <a
              className="underline underline-offset-4"
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noreferrer"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </SubSection>

        <SubSection title="2.9 Phone and Watch Payments (Notification Access)">
          <p>
            This feature is optional, and nothing is collected until you turn it on. If your version
            of the mobile app has it, the app can add the card payments you make with your phone or
            watch to your review queue (&quot;To review&quot;). There you check each payment, then
            save it as a receipt or delete it.
          </p>
          <p>
            <strong>On Android — what we read:</strong> the app needs Android&apos;s
            &quot;Notification access&quot; permission. When you turn the feature on in the app, the
            app first explains what it reads and asks you to accept; you then allow the access in
            the Android settings. The app then works also when it is closed. Android gives this
            access for the notifications of all your apps, but ReceiptOne looks at which app a
            notification comes from before it reads its content. It reads only those of Google
            Wallet, Google Play services (which can also show Google Wallet payments), Samsung
            Wallet, and the Samsung Wallet plug-in for Galaxy watches. It ignores the notifications
            of all other apps, such as your messages and email, without reading, storing, or sending
            their content. The Android permission applies to the app on that phone, so it also
            covers any other ReceiptOne account that signs in there, until it is turned off.
          </p>
          <p>
            <strong>Which notifications are kept:</strong> from these four apps, ReceiptOne keeps a
            notification only if its text contains a number written like an amount with cents (such
            as 12.50) and does not look like a refund or a reward. Another notification from these
            apps that contains such a number, not only a card payment, can therefore be saved too;
            you can delete it in your review queue. Each time Android connects the app to your
            notifications, the app also checks those of these four apps that are from the last 30
            minutes and still showing on your phone.
          </p>
          <p>
            <strong>On an iPhone:</strong> ReceiptOne does not read your notifications and has no
            access to Apple Pay or Apple Wallet. The app shows you how to create an automation in
            Apple&apos;s Shortcuts app. If you create it, it passes to ReceiptOne the merchant, the
            amount, and the card&apos;s name for payments made with the cards you choose.
          </p>
          <p>
            <strong>What we save for each payment:</strong>
          </p>
          <BulletList
            items={[
              "The merchant's name, the amount, the currency, and the date and time of the payment",
              'The card\'s name and last four digits, as your wallet app shows them (for example, "Visa ••1234"), and which wallet it was (Google Wallet, Samsung Wallet, or Apple Wallet)',
              "On Android, the title and text of the notification",
              "Technical identifiers, so that the same payment is not added twice",
            ]}
          />
          <p>
            Through this feature we do not ask for your full card number, its expiry date or
            security code, your PIN, or your bank sign-in details, and wallet notifications do not
            normally show them. We do not read the payment history kept in your wallet app. If you
            allow notifications, the app shows one for each payment it adds, with the payment&apos;s
            details.
          </p>
          <p>
            <strong>Why we collect it:</strong> to prepare a receipt from the payment, and to match
            it with a scan, an email, or a saved receipt that shows the same amount, currency, and
            day, so that a purchase is not counted twice. The notification&apos;s text is kept with
            the payment while it waits for your review. We do not sell this information or use it
            for advertising.
          </p>
          <p>
            <strong>Who receives it:</strong> while a payment waits in your review queue, it is
            stored with Google Cloud / Firebase, which hosts ReceiptOne (see Section 5), and is not
            sent to AI services. If you added a webhook that reports what arrives in your review
            queue, it sends to your web address the payment&apos;s merchant, amount, currency, and
            date, with the other details listed under &quot;Webhooks&quot; in Section 5 (such as
            when it was added and your account&apos;s email address), but not the card&apos;s name
            or last four digits, the name of the wallet, or the notification&apos;s text. Once you
            save the payment, it is a receipt like any other, and Sections 4 and 5 apply to it.
          </p>
          <p>
            <strong>How long we keep it:</strong> the details stay on your phone until the app can
            add them to your account; on an iPhone, they can meanwhile be included in the
            phone&apos;s own backup. If your trial or subscription has ended, the app goes on
            keeping new payments on your phone (at most the 200 most recent) and adds them if your
            access returns, until you turn the feature off. The payment then stays in your review
            queue, with no time limit, until you save it or delete it, it is matched with a scan or
            an email that shows the same amount, currency, and day, or your account is deleted. When
            you save it, the receipt keeps the merchant, the amount, the currency, the date,
            &quot;Card&quot; as the payment method, and a technical identifier made from the
            payment&apos;s details; the card&apos;s name and last four digits, the exact time, the
            name of the wallet, and the notification&apos;s text are deleted. What a webhook has
            sent stays in its delivery log for 30 days (Section 7). The app also keeps technical
            identifiers of recent payments on your phone, without their details, so that it does not
            add the same payment again.
          </p>
          <p>
            <strong>How to turn it off and delete it:</strong> on Android, open Profile → Phone
            &amp; watch payments → Turn off in the app, which opens the Android settings, and remove
            ReceiptOne&apos;s notification access there. On an iPhone, turn off or delete the
            automation in the Shortcuts app. New payments are then no longer collected; those
            already on your phone or in your review queue stay in the queue until you save or delete
            them. Deleting your account deletes them too (Section 8.5), and removing the app from
            your phone removes any payments still waiting on it.
          </p>
        </SubSection>
      </Section>

      <Section number="3" title="How We Use Personal Information">
        <p>We use personal information for the following purposes:</p>
        <BulletList
          items={[
            "To create, administer, and secure your account",
            "To provide, operate, maintain, and improve the Services",
            "To process receipt images and documents using OCR and AI-assisted tools",
            "To organize, classify, and summarize expenses and tax-related records",
            "To generate reports, exports, and user-requested outputs",
            "To add the card payments you make with your phone or watch to your review queue, if you turn this on (see Section 2.9)",
            "To check your receipts for possible duplicates, missing amounts, price increases, and items left waiting, and to send you expense alerts about them in the Services, on your phone, by email, or through Telegram",
            "To sync data across devices and supported platforms",
            "To send your receipts to, and import records from, the bank, accounting, and investment services you choose to connect",
            "To copy your receipt files to the Google Drive or Dropbox folder you choose",
            "To send your receipt data to the web addresses you add as webhooks",
            "To communicate with you about service-related notices, support, updates, and security matters",
            "To detect, investigate, prevent, or respond to fraud, abuse, security incidents, or technical issues",
            "To comply with legal obligations, enforce agreements, and protect rights, safety, and property",
          ]}
        />
        <p>
          Where permitted by law, we may also use de-identified or aggregated information for
          analytics, research, service improvement, and business operations.
        </p>
        <p>
          <strong>Important:</strong> ReceiptOne provides organizational and informational tools
          only and does not provide legal, accounting, tax, or financial advice.
        </p>
      </Section>

      <Section number="4" title="AI-Assisted and Automated Processing">
        <p>ReceiptOne uses automated tools and AI-assisted processing to:</p>
        <BulletList
          items={[
            "Extract structured data from receipt and document images",
            "Suggest merchant or expense categories",
            "Apply country-specific tax logic rules and calculation support",
            "Assist with recognition, normalization, and organization of uploaded content",
            "Answer the questions you ask the AI assistant",
            "Sort support requests by topic, so that the right person answers",
          ]}
        />
        <p>
          <strong>Who does the AI processing:</strong> Google, on our behalf, with its Gemini models
          (Vertex AI) and its Cloud Vision API. Section 5 lists what each of these two services
          receives. Google does not use this content to train its AI models.
        </p>
        <p>
          <strong>Your permission in the mobile app:</strong> starting with version 1.0.3, the
          ReceiptOne mobile app asks for your permission before it first sends a receipt or a PDF
          bank statement to Google&apos;s AI services. You can withdraw it at any time in the
          app&apos;s Settings, under &quot;AI receipt reading&quot;: the app then stops sending your
          receipts and statements to these services. Receipts by email, a connected mailbox, and the
          Telegram bot are paused or disconnected on their own pages, and the web application is not
          affected by this setting. You can always add receipts by hand. Regardless of this setting,
          Google&apos;s AI services receive the name of a merchant that is new to ReceiptOne, with
          your country, to find the merchant&apos;s category and logo, and your support requests, to
          sort them by topic.
        </p>
        <p>
          <strong>Limitations of AI processing:</strong>
        </p>
        <BulletList
          items={[
            "These processes do not make legal, credit, employment, insurance, or similarly significant decisions about individuals",
            "Users may review, edit, override, or delete resulting records within the Services at any time",
            "AI suggestions are for informational purposes only and should not be relied upon as definitive tax or financial advice",
          ]}
        />
      </Section>

      <Section number="5" title="How We Share Personal Information">
        <p>
          <strong>
            We do not sell personal information. We do not share personal information for
            cross-context behavioral advertising.
          </strong>
        </p>
        <p>
          We may disclose personal information to the following categories of recipients for
          business or operational purposes:
        </p>
        <BulletList
          items={[
            "Cloud hosting and infrastructure providers",
            "Authentication, storage, database, messaging, and platform service providers",
            "OCR, document analysis, and AI service providers",
            "Logging, diagnostics, and crash reporting providers",
            "Mapping and address lookup providers",
            "Subscription management providers and app store platforms",
            "Email, messaging, and customer communication providers",
            'Bank, accounting, investment, and cloud storage services that you choose to connect to your account (see "Services you choose to connect" below)',
            'Web addresses that you add as webhooks (see "Webhooks" below)',
            "An accountant or bookkeeper you invite to your account, for the data you choose to give them access to (you can revoke this access at any time)",
            "Professional advisors, auditors, insurers, and legal compliance providers where reasonably necessary",
            "Government authorities, courts, regulators, law enforcement, or other third parties where required by law or legal process",
          ]}
        />
        <h3 className="font-display text-lg font-semibold text-foreground">
          Service providers (processors) we use
        </h3>
        <p>
          The following service providers process personal information on our behalf. Each receives
          only the information needed for its function. Most of them process information outside
          Canada, mainly in the United States.
        </p>
        <DataTable
          headers={["Provider", "Information received", "Purpose", "Where processed"]}
          rows={[
            [
              "Google Cloud / Firebase (Google LLC): Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging, Remote Config, Performance Monitoring",
              "Account details (name, email, sign-in identifiers), receipts and uploaded documents, expense, mileage, trip location, and home office records, card payments added from your phone or watch (see Section 2.9), support requests, app instance identifiers, push tokens and the expense alerts sent to your phone (their text can name the merchant and the amounts), app performance data, and service logs",
              "Hosting, sign-in, database and file storage, server-side processing, alerts on your phone, app configuration, performance monitoring, and logging",
              "United States — outside Canada. Cloud Firestore: nam5 multi-region (Iowa and South Carolina). Cloud Functions: us-central1 (Iowa). Cloud Storage: United States. Cloud Messaging: Google's global infrastructure, which may be in other countries.",
            ],
            [
              "Google Vertex AI — Gemini (Google LLC)",
              "Receipt images and PDFs, the text read from them, and the names of your own categories; emails that reach your ReceiptOne receipt address and emails that our filters pick out in a mailbox you connected, with their sender, subject, text, and attachments; PDF bank statements you upload; for the AI assistant, your questions and its earlier answers in the conversation, which can include information from your records, such as amounts, merchant names, categories, and mileage totals; the subject, category, and message of your support requests, including messages sent through our contact form; and the name of a merchant that is new to ReceiptOne, with your country",
              "Receipt recognition and data extraction, deciding whether an email is a receipt, reading PDF bank statements, category suggestions, the AI assistant, sorting support requests by topic, and finding a merchant's category and website (for its logo)",
              "Google's global endpoint, which may route requests to any Google region, including the United States — outside Canada",
            ],
            [
              "Google Cloud Vision API (Google LLC)",
              "Receipt images and PDF documents from the mobile or web app, from emails that reach your ReceiptOne receipt address or that our filters pick out in a mailbox you connected, and from the Telegram bot",
              "Extracting text (OCR) from receipt images and PDF documents",
              "Google's global endpoint, which may route requests to any Google region, including the United States — outside Canada",
            ],
            [
              "Google Maps Platform (Google LLC)",
              "Addresses and place searches you enter, trip start and end points and the route shown on a trip's map, your IP address. The Google Maps component in the mobile app may also collect diagnostics, performance and usage data of the map, and a device identifier.",
              "Address search and autocomplete, converting trip coordinates into addresses, maps of your trips, and route and distance calculation for mileage trips",
              "United States and other Google locations — outside Canada",
            ],
            [
              "Sign in with Apple (Apple Inc.) and Google Sign-In (Google LLC) — only if you choose one of these options",
              "The sign-in request; Apple or Google shares your name and email address with us",
              "Sign-in, when you choose one of these options",
              "Apple's and Google's own systems — may be outside Canada",
            ],
            [
              "Apple Push Notification service (Apple Inc.) — only if you use the mobile app on an iPhone or iPad",
              "The push token of your iPhone or iPad and the expense alerts sent to it: their text, which can name the merchant and the amounts, and the identifiers that open the alert in the app",
              "Delivering expense alerts to your iPhone or iPad",
              "Apple's own systems — may be outside Canada",
            ],
            [
              "RevenueCat, Inc.",
              "Your account identifier, app store transaction identifiers, plan, renewal and subscription status, and country. The RevenueCat component in the mobile app also sends the device brand and model, the version of the operating system and of the app, the device's language settings, and an identifier of the app's installation on the device (on an iPhone or iPad, also identifierForVendor).",
              "Managing subscriptions and access to paid features",
              "United States — outside Canada",
            ],
            [
              "Mailgun Technologies, Inc. — only if email is sent to your personal ReceiptOne receipt address",
              "The emails sent to that address, with their attachments and sender details",
              "Receiving the emails with receipts sent to your personal ReceiptOne receipt address",
              "United States — outside Canada",
            ],
            [
              "Telegram (Telegram Messenger Inc.) — only if you connect the ReceiptOne bot",
              "Your Telegram user and chat identifiers, the receipt photos, files and messages you send the bot, our replies, and the expense alerts we send you, whose text can name the merchant and the amounts",
              "Receiving receipts and support messages, and sending expense alerts, through Telegram",
              "Telegram's data centres in several countries — outside Canada",
            ],
            [
              "Resend (Plus Five Five, Inc.)",
              "Your email address and name, message contents, and any report you choose to email",
              "Sending service emails, such as trial and account notices, expense alerts, accountant invitations, support replies, and reports you choose to email",
              "United States — outside Canada",
            ],
            [
              "Logo.dev (Simple Casual, LLC)",
              "Merchant names or domains; your IP address and browser information when a logo loads in your browser",
              "Showing merchant logos next to your expenses",
              "United States — outside Canada",
            ],
            [
              "Vercel Inc.",
              "Your IP address, browser information, the pages you request, and information you submit through our website and web app",
              "Hosting receipt-one.com and the ReceiptOne web app",
              "United States and Vercel's global edge network — outside Canada",
            ],
            [
              "Google reCAPTCHA via Firebase App Check (Google LLC)",
              "Your IP address, browser and device information, interaction signals, and Google cookies",
              "Protecting our website's contact form from automated abuse",
              "United States — outside Canada",
            ],
            [
              "Google Analytics (Google LLC) — only if you accept analytics cookies",
              "Your IP address, browser and device information, the pages you view on receipt-one.com and in the ReceiptOne web app, the buttons you click, whether and how you sign up, and Google Analytics cookies",
              "Measuring visits to our website and web app and the performance of our ads",
              "United States — outside Canada",
            ],
            [
              "PostHog, Inc. — only if you accept analytics cookies",
              "A random identifier or your account identifier, the types of pages you open and the actions you complete in the web app, browser and device information, and technical error details; no receipt contents, amounts, or email address",
              "Measuring how the web app is used and receiving its error reports",
              "United States — outside Canada",
            ],
            [
              "Google Fonts (Google LLC)",
              "Your IP address and browser information",
              "Delivering the fonts our website and web app use",
              "United States — outside Canada",
            ],
            [
              "ExchangeRate-API (open.er-api.com)",
              "Your IP address and browser information; no account or expense data",
              "Currency exchange rates in the web app",
              "Not stated by the provider",
            ],
          ]}
        />
        <p>
          Apple (App Store) and Google (Google Play) process payments for mobile subscriptions under
          their own terms and privacy policies, as described in Section 2.3. Apple and Google do not
          give us the details of the card you use to pay for your subscription.
        </p>
        <p>
          The name of a merchant that is new to ReceiptOne is added to a merchant list shared by all
          ReceiptOne accounts, without your name, your account, or any amount.
        </p>
        <p>
          We instruct all service providers to process personal information on our behalf and for
          limited purposes related to providing and supporting the Services, subject to applicable
          contracts, confidentiality obligations, and security requirements. We require these
          service providers to give your personal information the same or equal protection as stated
          in this Privacy Policy.
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Services you choose to connect
        </h3>
        <p>
          ReceiptOne can exchange information with the services below. This happens only if you
          connect the service to your ReceiptOne account yourself, and it stops when you disconnect
          it. To connect, you sign in on the service&apos;s own page and approve the access there:
          ReceiptOne does not see or store the password of your bank, your accounting software, your
          broker, or your cloud storage. Each of these services handles the information it holds
          under its own terms and privacy policy. Connected mailboxes (Gmail and Outlook) are
          described in Section 2.8.
        </p>
        <DataTable
          headers={["Service", "Information sent and received", "Purpose", "Where processed"]}
          rows={[
            [
              "QuickBooks Online (Intuit) — only if you connect your QuickBooks company",
              "Sent: the business receipts you choose to send, or new business receipts if you turn on automatic sending, each with its merchant, date, amounts, taxes, category, comment, invoice number, and the receipt file. Personal receipts are not sent. Received: your company's name, country, and currency, and its lists of accounts, tax codes, and vendors. We do not read the transactions in your QuickBooks books; we only learn if an entry made from one of your receipts is later deleted or voided there.",
              "Recording your receipts in your QuickBooks Online books as expenses, bills, or journal entries, with the receipt file attached",
              "Intuit's own systems — may be outside Canada",
            ],
            [
              "Xero — only if you connect your Xero organisation",
              "Sent: the receipts you choose to send, or new receipts if you turn on automatic sending (business receipts only, unless you change that setting), each with its merchant, date, amounts, taxes, account, and, unless you turn it off, the receipt file. Received: your organisation's name, country, and currency, its lists of expense accounts, payment accounts, and tax rates, and the Xero contact that matches a receipt's merchant. Nothing from Xero is read into your ReceiptOne records.",
              "Recording your receipts in Xero as spend money transactions or bills, with the receipt file attached",
              "Xero's own systems — may be outside Canada",
            ],
            [
              "FreshBooks — only if you connect your FreshBooks account",
              "Sent: the receipts you choose to send, or new receipts if you turn on automatic sending (business receipts only, unless you change that setting), each with its vendor, date, amount, currency, taxes, category, a note with the receipt's ReceiptOne reference and link, and, unless you turn it off, the receipt file. Received: the businesses on your FreshBooks sign-in (their names and your role in each) and the chosen business's lists of expense categories and taxes. Nothing from FreshBooks is read into your ReceiptOne records.",
              "Recording your receipts in FreshBooks as expenses, with the receipt file attached",
              "FreshBooks' own systems — may be outside Canada",
            ],
            [
              "Plaid — only if you connect a bank account, where this option is available",
              "Sent: your ReceiptOne account identifier, with the connection request. You sign in to your bank in Plaid's window and choose there which accounts to share. Received: your bank's name; each chosen account's name, type, currency, and the last digits of its number; and that account's transactions, starting up to 90 days before you connect, of which we keep the date, amount, currency, description, merchant name, and whether the transaction is still pending.",
              "Importing your bank and card transactions so that you can match them to receipts and find spending that has no receipt",
              "Plaid's own systems — may be outside Canada",
            ],
            [
              "SnapTrade — only if you connect a brokerage account, where this option is available",
              "Sent: a random identifier created for you, with the connection request; not your name, email address, or ReceiptOne account identifier. You accept SnapTrade's End User Terms and sign in to your broker in SnapTrade's window. Received, with read-only access (ReceiptOne cannot trade or move money): your broker's name; each account's name, type, currency, status, value, and masked number; your holdings; and your transactions, including their date, type, security, quantity, price, amount, fees, currency, and description. We do not store the account holder's name, email address, or postal address, and instead of the full account number we keep only a code derived from it that cannot be turned back into the number.",
              "Importing your investment transactions to work out your adjusted cost base and capital gains for Schedule 3 of a Canadian tax return",
              "SnapTrade's own systems — may be outside Canada",
            ],
            [
              "Google Drive (Google LLC) — only if you connect your Google Drive",
              "Sent: a copy of the file of each saved receipt that matches the settings you choose (business and personal receipts, unless you limit them), named with the receipt's date, merchant, amount, currency, and a short reference; the names of the folders ReceiptOne creates for the copies, such as those for a month or a category; and technical marks that only ReceiptOne can see, by which it recognizes its own copies. Received: the name, email address, and identifier of your Google account; the names and links of the folders ReceiptOne created or you chose for it; and the name, location, and link of each copy. The permission covers only the files and folders that ReceiptOne creates or that you choose for it, not the rest of your Google Drive.",
              "Copying your receipt files to the Google Drive folder you choose",
              "Google's own systems — may be outside Canada",
            ],
            [
              "Dropbox (Dropbox, Inc.) — only if you connect your Dropbox",
              "Sent: a copy of the file of each saved receipt that matches the settings you choose (business and personal receipts, unless you limit them), named with the receipt's date, merchant, amount, currency, and a short reference; and the names of the folders ReceiptOne creates for the copies, such as those for a month or a category. Received: the name, email address, and identifier of your Dropbox account, with other account details that Dropbox sends at the same time and we do not keep (such as country, language, and account type); while you choose a folder, the list of what is in each folder you open, files included, with their names, sizes, and dates (ReceiptOne shows you only the folders and does not keep the list); and the name, location, and link of the folder you chose and of each copy. Dropbox's permission covers your whole Dropbox: it lets ReceiptOne see the names and other details of your files and folders and add, change, move, or delete files, but not open what is in them. ReceiptOne uses it only to show you your folders and to keep its copies in the folder you choose.",
              "Copying your receipt files to the Dropbox folder you choose",
              "Dropbox's own systems — may be outside Canada",
            ],
          ]}
        />
        <p>
          You do not have to connect a bank or a broker. You can upload a bank or card statement
          file, or import a file exported from your broker; these files come to ReceiptOne only and
          do not pass through Plaid or SnapTrade.
        </p>
        <p>
          <strong>Access keys:</strong> the keys that let ReceiptOne reach a connected service are
          stored encrypted on our servers and never reach your browser or phone.
        </p>
        <p>
          <strong>Disconnecting:</strong> you can disconnect a service at any time in ReceiptOne,
          also after your trial or subscription has ended. ReceiptOne then stops exchanging
          information with it, asks the service to end our access, and deletes the access keys it no
          longer needs. What you already sent to QuickBooks, Xero, or FreshBooks stays in your books
          there until you delete it there, and the copies in your Google Drive or Dropbox stay there
          too. Bank and investment records already imported stay in your ReceiptOne account until
          you delete them, and when you disconnect a bank or a broker you can choose to delete what
          was imported from it.
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Cloud sync (Google Drive and Dropbox)
        </h3>
        <p>
          Cloud sync copies your receipt files to a folder in your own Google Drive or Dropbox.
          Nothing is copied until you choose the folder. After that, the receipts that match your
          settings, those already saved and new ones, are copied automatically, into subfolders by
          month or by category unless you choose to have no subfolders. When such a receipt changes,
          ReceiptOne updates its copy: it replaces the file&apos;s contents if the receipt has a new
          file and, unless you moved or renamed the copy yourself, renames it or moves it to the
          right subfolder. You can pause copying or disconnect at any time.
        </p>
        <BulletList
          items={[
            "The copies are your files, in your own account. Anyone you share the folder with can open them. If a receipt was the text of an email, its copy shows that text and the email's subject, sender, and date. ReceiptOne does not delete the copies: they stay when you delete a receipt, change your settings, choose another folder, disconnect, or delete your ReceiptOne account, until you delete them in Google Drive or Dropbox.",
            "What we keep while the service is connected: the name and email address that Google or Dropbox gives for your account, used only to show you which account is connected and, with Google, to suggest it when you reconnect; a code derived from the account's identifier, so that one Google or Dropbox account serves only one ReceiptOne account; the folder's name, location, link, and identifiers; your settings and the connection's status; a record of each copy (its name, location, link, identifiers, and status); and the encrypted access keys. All of it is deleted when you disconnect. If you only remove ReceiptOne's permission in your Google or Dropbox account, copying stops and the access keys are deleted the next time ReceiptOne tries to use them; the rest stays until you disconnect in ReceiptOne or delete your ReceiptOne account.",
            "We do not open or import the other files in your Google Drive or Dropbox. What we receive from Google Drive or Dropbox is shared only with the providers that host ReceiptOne (Google Cloud / Firebase, where it is stored, and Vercel, both listed above), unless you agree or the law requires it. None of it is sold, used for advertising, or used to train AI models. ReceiptOne, not Google or Dropbox, is responsible for the privacy, security, and integrity of the information it receives from them.",
          ]}
        />
        <p>
          ReceiptOne&apos;s use and transfer to any other app of information received from Google
          APIs, Google Drive included, will adhere to the{" "}
          <a
            className="underline underline-offset-4"
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. For this information, those requirements prevail
          over anything broader in this Privacy Policy, such as the use of aggregated information
          (Section 3) and corporate transactions (below).
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">Webhooks</h3>
        <p>
          In the web app you can add a webhook: a web address to which ReceiptOne sends your receipt
          data automatically, for example to your own server or to an automation tool such as Zapier
          or Make. You enter the address yourself, so please use only an address you control or
          trust. Whoever runs it receives the data and handles it under their own terms, and it may
          be outside Canada. We do not check who they are.
        </p>
        <BulletList
          items={[
            "What is sent, for the events you choose: when a document or a card payment arrives in your review queue, and when a receipt is saved, changed, sent to your accounting software, or deleted: its merchant, date, amounts, taxes, currency, category, business or personal tag, payment method, document number, your note, status, how and when it was added, and its identifiers and links in ReceiptOne and in your accounting software; and your ReceiptOne account identifier and email address. This includes documents found in a connected mailbox: what is sent then says that they came from a mailbox and, while they wait in your review queue, gives the date of the email. It also includes the card payments added from your phone or watch (Section 2.9), but not the card's name or last four digits, the name of the wallet, or the notification's text.",
            "Sent only if you turn it on for the webhook: a link to the receipt's file that works for 1 hour (if the receipt was the text of an email, the file shows that text and its sender); and, for receipts found in a connected mailbox, the sender's address, the message's identifier, and your mailbox's address.",
            "What we keep: the address, your choices for it, an encrypted key that signs each request, and a log of what was sent and how the address answered. A log entry is deleted after 30 days, or when you delete the webhook. We also keep counters, how many of your webhooks are on and how many requests were sent on the last day of use, until you delete your account.",
          ]}
        />
        <p>
          You can disable or delete a webhook at any time, also after your trial or subscription has
          ended. Sending then stops. We cannot delete what the address has already received.
        </p>
        <p>
          <strong>Corporate transactions:</strong> We may also disclose personal information in
          connection with a merger, financing, acquisition, reorganization, sale of assets,
          bankruptcy, or similar corporate transaction, subject to appropriate safeguards where
          required by law.
        </p>
      </Section>

      <Section number="6" title="International and Cross-Border Processing">
        <p>
          <strong>Where your information is stored:</strong> ReceiptOne&apos;s database, files, and
          server-side processing run on Google Cloud / Firebase in the United States:
        </p>
        <BulletList
          items={[
            "Cloud Firestore (account, expense, mileage, and home office records): nam5, a multi-region in the United States (Iowa and South Carolina)",
            "Cloud Storage (receipt images and uploaded documents): United States",
            "Cloud Functions (server-side processing): us-central1 (Iowa, United States)",
          ]}
        />
        <p>
          <strong>
            If you are in Canada, your personal information is stored and processed in the United
            States.
          </strong>{" "}
          Other service providers listed in Section 5 also process personal information outside
          Canada, mainly in the United States; that table shows where each one processes it. The
          services you choose to connect (Section 5) process information in their own systems, which
          may be outside Canada.
        </p>
        <p>
          <strong>For residents of Quebec:</strong> your personal information is communicated
          outside Quebec, to the United States and to the other places shown in the table in Section
          5, for the purposes described in this Privacy Policy.
        </p>
        <p>
          <strong>Legal implications:</strong> As a result, personal information may be subject to
          the laws of those jurisdictions, including lawful access requests by courts, regulators,
          or law enforcement authorities (for example, under the U.S. CLOUD Act or equivalent
          Canadian legislation).
        </p>
        <p>
          We use contractual, technical, and organizational safeguards that are appropriate to the
          sensitivity of the information and the nature of the processing, including Standard
          Contractual Clauses or equivalent mechanisms where required by law.
        </p>
      </Section>

      <Section number="7" title="Data Retention">
        <p>
          We retain personal information for as long as reasonably necessary for the purposes
          described in this Privacy Policy, including to provide the Services and comply with legal,
          accounting, tax, security, dispute resolution, and enforcement obligations.
        </p>
        <p>
          <strong>General retention periods:</strong>
        </p>
        <DataTable
          headers={["Data type", "Retention period"]}
          rows={[
            [
              "Account information",
              "While account is active + reasonable period thereafter for legal/security purposes",
            ],
            [
              "Receipts, expenses, mileage, reports, uploaded documents",
              "Until you delete them, request deletion, or account is deleted (unless longer retention required by law)",
            ],
            [
              "Card payments from your phone or watch waiting in your review queue (Section 2.9)",
              "Until you save or delete them, they are matched with a scan or an email that shows the same amount, currency, and day, or your account is deleted; a payment you save is kept like your other receipts",
            ],
            [
              "Trip location data",
              "Stored with the trip until you delete the trip or your account",
            ],
            [
              "Bank transactions and investment records",
              "Until you delete them or your account is deleted",
            ],
            [
              "Connections to the services you choose to connect (Section 5), their access keys, and Cloud sync's records of its copies",
              "Until you disconnect the service or your account is deleted; a bank or brokerage connection is also closed 30 days after your trial or subscription ends",
            ],
            ["Webhooks and their signing keys", "Until you delete the webhook or your account"],
            ["Webhook delivery log", "30 days, or until you delete the webhook or your account"],
            [
              "Support communications",
              "Reasonable period to manage support history, disputes, and service quality",
            ],
            [
              "Push token of the mobile app",
              "Until you sign out of the app on that device while it is online, or your account is deleted; otherwise, 270 days after you last opened the app",
            ],
            [
              "Expense alerts",
              "Up to 400 days for the alert; its notice in your ReceiptOne notifications stays until your account is deleted, even if you dismiss it. When you delete a receipt the alert is about, the merchant, the amount, and the date are removed from the alert, and its notice is deleted",
            ],
            [
              "Price increases found in your recurring payments",
              "Up to 800 days, or until you delete a receipt that shows the increase or your account is deleted",
            ],
            ["AI assistant conversations", "Until your account is deleted"],
            [
              "Logs, security records, analytics, diagnostics",
              "Limited period necessary for troubleshooting, fraud prevention, security, and performance monitoring",
            ],
            [
              "Backup copies",
              "Limited period according to backup, disaster recovery, and record management processes",
            ],
            [
              "After you delete your account",
              "Deleted within 7 days of your request, except the limited records described in Section 8.5 (Account Deletion)",
            ],
          ]}
        />
        <p>
          <strong>Important note regarding service provider caching:</strong> Despite deletion from
          our active systems, our service providers (including Google Cloud and Mailgun) may retain
          hashed, logged, or cached copies of data for a limited period (typically up to 30 days)
          for security, abuse prevention, and fraud detection purposes. This is permitted under
          their respective terms of service and applicable law. After such period, residual copies
          are deleted or rendered unreadable.
        </p>
      </Section>

      <Section number="8" title="Your Privacy Rights">
        <SubSection title="8.1 Canada (PIPEDA and Quebec Law 25)">
          <p>You have the right to:</p>
          <BulletList
            items={[
              "Access personal information we hold about you",
              "Correct inaccurate or incomplete personal information",
              "Withdraw consent (subject to legal or contractual restrictions and reasonable notice)",
              "Delete your personal information (subject to legal exceptions)",
              "Complain to the Office of the Privacy Commissioner of Canada or, for Quebec residents, the Commission d'accès à l'information du Québec (CAI)",
            ]}
          />
        </SubSection>

        <SubSection title="8.2 United States (California and other states)">
          <p>
            Depending on your state of residence and subject to applicable exceptions, you may have
            the right to:
          </p>
          <BulletList
            items={[
              "Know what categories of personal information we collect, use, disclose, and retain",
              "Access specific pieces of personal information",
              "Delete personal information",
              "Correct inaccurate personal information",
              "Opt out of the sale or sharing of personal information (ReceiptOne does not sell or share for cross-context behavioral advertising)",
              "Limit the use of sensitive personal information (ReceiptOne uses such information only for limited permitted purposes)",
              "Non-discrimination — you will not be discriminated against for exercising your privacy rights",
            ]}
          />
          <p>
            Because ReceiptOne does not sell personal information or share personal information for
            cross-context behavioral advertising, we do not offer a &quot;Do Not Sell or Share&quot;
            mechanism for activities that we do not engage in.
          </p>
        </SubSection>

        <SubSection title="8.3 How to Submit Requests">
          <p>You may submit privacy requests by contacting:</p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="mailto:support@receipt-one.com"
            >
              support@receipt-one.com
            </a>{" "}
            <strong>Subject line:</strong> &quot;Privacy Request&quot;
          </p>
          <p>
            <strong>Contact form:</strong> if you prefer not to use email, submit your request
            through our{" "}
            <Link
              to="/contact"
              className="font-medium text-foreground underline underline-offset-4"
            >
              contact form
            </Link>
            .
          </p>
          <p>
            <strong>Mail:</strong> Privacy Officer, Flutter Horizon, 6555 Bonsor Ave, Burnaby, BC
            V5H 3E9, Canada.
          </p>
          <p>
            To delete your account, you can also use the in-app and web options described in Section
            8.5 (Account Deletion) or at{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="https://app.receipt-one.com/delete-account"
            >
              app.receipt-one.com/delete-account
            </a>
            .
          </p>
          <p>In your request, please include:</p>
          <BulletList
            items={[
              "Your full name",
              "Email address associated with your account",
              "Specific details of your request",
              "Any supporting documentation (if applicable)",
            ]}
          />
          <p>
            <strong>Authorized agents:</strong> Where required by law, authorized agents may submit
            requests on behalf of individuals, subject to appropriate verification and written
            authorization.
          </p>
        </SubSection>

        <SubSection title="8.4 Verification and Appeals">
          <p>
            <strong>Verification process:</strong> To protect your personal information, we will
            verify your identity before fulfilling a request. Verification may include:
          </p>
          <BulletList
            items={[
              "Confirming access to the email address associated with your account",
              "Requesting information that matches our records",
              "Using other reasonable authentication measures",
            ]}
          />
          <p>
            If we cannot verify your identity or authority to act, we may deny or limit the request
            as permitted by law.
          </p>
          <p>
            <strong>Appeals process:</strong> If we deny a request, we will provide you with:
          </p>
          <BulletList
            items={[
              "A clear explanation of the basis for denial",
              "Information about how you may appeal that decision",
            ]}
          />
          <p>
            To appeal, please reply to our denial notice or contact us at support@receipt-one.com
            with &quot;Appeal&quot; in the subject line.
          </p>
          <p>
            <strong>Response timing:</strong> We will respond to verified requests within the
            timeframes required by applicable law (typically 30 days for PIPEDA, 45 days for
            CCPA/CPRA, with possible extensions where permitted).
          </p>
        </SubSection>

        <SubSection title="8.5 Account Deletion">
          <p>
            You can delete your ReceiptOne account and its data at any time, in any of these ways:
          </p>
          <BulletList
            items={[
              "In the mobile app (Android or iPhone): Profile → Edit profile → Delete account → Delete profile permanently. Accountant accounts can also start from Accountant Settings.",
              "On the web: sign in at app.receipt-one.com → Settings → Account → Danger zone → Delete account.",
              'By email: write to support@receipt-one.com from the email address of your account with the subject "Delete my account". We verify the request as described in Section 8.4.',
            ]}
          />
          <p>
            Step-by-step instructions are also available without signing in at{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="https://app.receipt-one.com/delete-account"
            >
              https://app.receipt-one.com/delete-account
            </a>
            .
          </p>
          <p>
            <strong>What happens:</strong> When you confirm, your account is scheduled for deletion
            and your T2125 business details, including your Social Insurance Number, are deleted
            right away. If you sign in with Apple, we also revoke ReceiptOne&apos;s access to your
            Apple ID. Our deletion process runs weekly, so within 7 days we delete your sign-in
            account and all data linked to it, including:
          </p>
          <BulletList
            items={[
              "Your profile and settings",
              "Receipts and expenses, with their photos, PDFs, and other uploaded files",
              "Trips, routes, saved places, and vehicles",
              "Reports and the files generated for them, home office records, tax years, and GST/HST returns",
              "Your receipt email inbox, the emails received there, and the receipts and card payments waiting for review",
              "Bank statements and bank transactions, investment records, and your connections to bank, accounting, investment, cloud storage, and mailbox services, with their access keys (what you already sent to QuickBooks, Xero, or FreshBooks stays in your books there, and the copies in your Google Drive or Dropbox stay there)",
              "Your webhooks, their signing keys, and their delivery log (what a web address has already received stays there)",
              "Support requests and their attachments, AI assistant conversations, notifications, and activity logs linked to your account",
              "Your subscription status records and the Telegram bot link, if any",
            ]}
          />
          <p>
            Any accountant access ends: active access you granted (or, for accountants, received) is
            revoked, pending invitations are cancelled, and export files prepared for an accountant
            are deleted. Deletion cannot be undone. If a step fails, it is retried in the next
            weekly run.
          </p>
          <p>
            <strong>What we keep:</strong>
          </p>
          <BulletList
            items={[
              "The name part (before the @) of your receipt email address, with no link to you or your data, so the address is never issued to another person and mail meant for you never reaches a stranger",
              "Records that an accountant's access was revoked or an invitation cancelled, and accountant access logs, kept as security and audit records",
              "Audit records of actions our staff took on support requests or for moderation",
              "Technical counters and storage records without the content of your receipts or files (for example, rate limits, and the storage path of each deleted file, which may include its file name), linked only to a random account identifier",
              "If you connected a brokerage account through SnapTrade: the record that you accepted SnapTrade's End User Terms (terms version, date, platform, and the random identifier used with SnapTrade), kept for 6 years as proof of that consent, with no name or email address and with your account identifier replaced by a code that cannot be turned back into it",
              "Server logs and backup copies for the limited periods described in Section 7, and any records we must keep by law",
            ]}
          />
          <p>
            <strong>Subscriptions:</strong> Deleting your account does not cancel a subscription
            purchased through Google Play or the Apple App Store. Cancel it separately in Google
            Play (Payments &amp; subscriptions → Subscriptions) or in your Apple ID settings
            (Subscriptions), preferably before you delete your account. Apple, Google, and
            RevenueCat keep their own records of your purchases under their own policies.
          </p>
          <p>
            You can also delete individual receipts, trips, reports, and photos in the app at any
            time without deleting your account.
          </p>
        </SubSection>
      </Section>

      <Section number="9" title="Consent">
        <SubSection title="9.1 General Consent">
          <p>
            By creating an account, uploading receipts or documents, enabling optional features, or
            otherwise using the Services, you consent to the collection, use, and disclosure of
            personal information as described in this Privacy Policy, except where applicable law
            requires a different form of consent.
          </p>
        </SubSection>

        <SubSection title="9.2 Express Consent for Quebec Residents and Sensitive Information">
          <p>
            <strong>For residents of Quebec (Canada):</strong> Where required by Quebec&apos;s Law
            25, we obtain <strong>express consent</strong> before collecting, using, or disclosing
            your personal information.
          </p>
          <p>
            <strong>For sensitive personal information (all users):</strong> Where required by
            applicable law (including CPRA for sensitive personal information), we obtain{" "}
            <strong>express consent</strong> before collecting, using, or disclosing financial or
            expense-related data contained in receipts, reports, and uploaded documents, and in card
            payments added from your phone or watch.
          </p>
          <p>
            <strong>How express consent is obtained:</strong> Express consent is obtained when you:
          </p>
          <BulletList
            items={[
              "Check a box indicating your agreement during account creation, OR",
              'Take an affirmative action (such as clicking "I Agree" or "Accept") before using receipt scanning or expense tracking features, OR',
              'Tap "Accept" on the screen that the Android app shows before it opens the notification access settings, or create the automation in Apple\'s Shortcuts app on an iPhone (see Section 2.9)',
            ]}
          />
          <p>
            You may withdraw express consent at any time by contacting us or in one of the other
            ways listed in Section 9.3. If you withdraw consent for processing that is necessary to
            provide the Services, some features or the Services themselves may no longer be
            available.
          </p>
        </SubSection>

        <SubSection title="9.3 Withdrawal of Consent">
          <p>You may withdraw consent for certain processing by:</p>
          <BulletList
            items={[
              "Deleting specific content (receipts, expenses, documents)",
              "Disconnecting a mailbox or another service you connected (see Sections 2.8 and 5)",
              "Disabling optional device permissions",
              "Turning off notification access for ReceiptOne on Android, or the automation in Apple's Shortcuts app on an iPhone (see Section 2.9)",
              'Turning off "AI receipt reading" in the Settings of the mobile app, from version 1.0.3 (see Section 4)',
              "Turning off expense alerts on your phone, by email, or through Telegram in the expense alert settings",
              "Deleting your account",
              "Contacting us directly",
            ]}
          />
          <p>
            If you withdraw consent for processing that is necessary to provide the Services, some
            features or the Services themselves may no longer be available.
          </p>
        </SubSection>
      </Section>

      <Section number="10" title="Security Safeguards">
        <p>
          We implement administrative, technical, and organizational safeguards designed to protect
          personal information, including:
        </p>
        <DataTable
          headers={["Measure", "Description"]}
          rows={[
            [
              "Encryption in transit",
              "TLS or similar protocols for all data transmitted over networks",
            ],
            ["Access controls", "Least-privilege access, role-based authentication"],
            ["Logging and monitoring", "Audit measures for security-sensitive activity"],
            [
              "Infrastructure security",
              "Reasonable steps to secure cloud environments (Firebase, Google Cloud)",
            ],
          ]}
        />
        <p>
          <strong>Limitation:</strong> No method of transmission over the Internet or method of
          electronic storage is completely secure. Accordingly, we cannot guarantee absolute
          security. In the event of a data breach affecting your personal information, we will
          notify you and relevant authorities as required by applicable law.
        </p>
      </Section>

      <Section number="11" title="Children's Privacy">
        <p>
          The Services are intended for adults and business users and are not directed to children
          under the age of 18 (or the age of majority in your jurisdiction).
        </p>
        <p>
          We do not knowingly collect personal information from children. If you believe a child has
          provided personal information to us, please contact us immediately so that we can review
          and delete such information.
        </p>
      </Section>

      <Section number="12" title="Changes to This Privacy Policy">
        <p>We may update this Privacy Policy from time to time to reflect changes in:</p>
        <BulletList
          items={["Our practices or technologies", "Legal requirements", "The Services themselves"]}
        />
        <p>
          <strong>Notification of material changes:</strong>
        </p>
        <BulletList
          items={[
            'We will revise the "Last updated" date at the top of this policy',
            "For material changes, we will provide additional notice through the Services (e.g., in-app notification or email)",
            "Continued use of the Services after changes constitutes acceptance of the updated policy, except where applicable law requires explicit re-consent",
          ]}
        />
      </Section>

      <Section number="13" title="Contact Information">
        <p>
          <strong>Person in charge of the protection of personal information</strong> (including for
          the purposes of Quebec&apos;s Law 25): Privacy Officer, Flutter Horizon —{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="mailto:support@receipt-one.com"
          >
            support@receipt-one.com
          </a>
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="mailto:support@receipt-one.com"
          >
            support@receipt-one.com
          </a>{" "}
          <strong>Subject line for privacy matters:</strong> &quot;Privacy Request&quot;
        </p>
        <p>
          <strong>Contact form:</strong>{" "}
          <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">
            receipt-one.com/contact
          </Link>
        </p>
        <p>
          <strong>Mail:</strong> Flutter Horizon, 6555 Bonsor Ave, Burnaby, BC V5H 3E9, Canada
        </p>
        <div className="space-y-3">
          <p>
            <strong>Regulatory complaints (Canada):</strong> Office of the Privacy Commissioner of
            Canada{" "}
            <a
              className="underline underline-offset-4"
              href="https://www.priv.gc.ca/en/report-a-concern/"
              target="_blank"
              rel="noreferrer"
            >
              https://www.priv.gc.ca/en/report-a-concern/
            </a>
          </p>
          <p>
            <strong>Regulatory complaints (Quebec):</strong> Commission d&apos;accès à
            l&apos;information du Québec (CAI){" "}
            <a
              className="underline underline-offset-4"
              href="https://www.cai.gouv.qc.ca/"
              target="_blank"
              rel="noreferrer"
            >
              https://www.cai.gouv.qc.ca/
            </a>
          </p>
          <p>
            <strong>Regulatory complaints (California):</strong> California Attorney General{" "}
            <a
              className="underline underline-offset-4"
              href="https://oag.ca.gov/privacy"
              target="_blank"
              rel="noreferrer"
            >
              https://oag.ca.gov/privacy
            </a>
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Flutter Horizon. ReceiptOne is operated by Flutter Horizon. All rights reserved.
        </p>
      </Section>
    </PrivacyDocument>
  );
}
