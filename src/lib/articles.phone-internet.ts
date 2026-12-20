/**
 * Phone and internet costs for the self-employed (CA only): one guide in the
 * Tax Deductions category, added 2026-12-19. Appended to ARTICLES in
 * src/lib/articles.ts. Every CRA rule below was read on the canada.ca pages
 * listed in its sources block on December 19, 2026. Where canada.ca gives no
 * rule (no fixed method for the phone percentage; no line named for
 * internet), the article says so instead of supplying one. The worked example
 * is hypothetical and labelled that way.
 */
import type { Article } from "@/lib/articles";

const CRA = "https://www.canada.ca/en/revenue-agency";
const T4002 = `${CRA}/services/forms-publications/publications/t4002`;
const ITC = `${CRA}/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit`;

const SRC = {
  t4002Expenses: { label: "T4002, Chapter 3 – Expenses", href: `${T4002}/t4002-5.html` },
  t4002Cca: { label: "T4002, Chapter 4 – Capital cost allowance", href: `${T4002}/t4002-6.html` },
  homeUse: {
    label: "Business-use-of-home expenses (Form T2125)",
    href: `${CRA}/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/completing-form-t2125/business-use-home-expenses.html`,
  },
  itcEligibility: {
    label: "Calculate input tax credits: ITC eligibility percentage",
    href: `${ITC}/calculate-eligibility-percentage.html`,
  },
  itcUse: {
    label: "Calculate input tax credits: percentage of use in commercial activities",
    href: `${ITC}/calculate-percentage-use-commercial-activities.html`,
  },
  line22900: {
    label: "Line 22900 – Other employment expenses",
    href: `${CRA}/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses.html`,
  },
  retention: {
    label: "How long to keep records",
    href: `${CRA}/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html`,
  },
};

const CHECKED =
  "All read on canada.ca on December 19, 2026. Guide T4002 is the 2025 edition, the newest published. This is general information, not tax advice.";

const article = (slug: string) => `/articles/${slug}`;

export const PHONE_INTERNET_ARTICLES: Article[] = [
  {
    slug: "phone-internet-deduction-self-employed-canada",
    title: "Deduct Phone & Internet When Self-Employed in Canada (2026)",
    displayTitle: "Phone and Internet Deductions for the Self-Employed in Canada",
    excerpt:
      "Self-employed in Canada? Claim the business share of your phone and internet on T2125, buy the phone through CCA, and claim ITCs if GST/HST registered.",
    category: "Tax Deductions",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    image: {
      path: "/articles/phone-internet-deduction-self-employed-canada.webp",
      width: 1280,
      height: 720,
      alt: "Home internet router with status lights on a wooden desk, a cost in the phone and internet deduction",
    },
    tags: [
      "phone and internet deduction",
      "cell phone",
      "internet expense",
      "line 9220",
      "CCA",
      "GST/HST",
      "T2125",
      "CRA",
      "self-employed",
    ],
    relatedSlugs: [
      "self-employed-tax-deductions-canada",
      "home-office-deduction-canadian-freelancers",
      "t2125-form-guide-canada",
    ],
    quickAnswer:
      "Yes. The phone and internet deduction for self-employed people in Canada covers the business share of your cell phone airtime and home internet, claimed on Form T2125, and the full basic rate of a line used only for business. A phone you buy is claimed through capital cost allowance, not as an expense. Keep bills that support your percentage.",
    receiptOneHelps: {
      items: [
        "Forward your carrier's and internet provider's e-mailed bills to your own ReceiptOne address, or photograph a paper bill, so every month is on file.",
        "Your T2125 report groups your expenses by T2125 line for you or your accountant.",
        "If you are registered for GST/HST, the GST/HST returns worksheet fills in your input tax credits from your receipts; you enter your sales and the tax you collected. It does not file anything with the CRA.",
      ],
      link: { label: "See how ReceiptOne works.", href: "/ca" },
    },
    body: [
      {
        type: "p",
        text: "A phone and an internet connection are among the few costs almost every freelancer shares between work and home. The phone and internet deduction for the self-employed in Canada follows one idea from Guide T4002: since you cannot deduct personal expenses, enter only the business part of an expense on Form T2125.",
      },
      {
        type: "p",
        text: "If you want to claim a cell phone on taxes in Canada as a sole proprietor, this guide covers what you can claim, how to support your percentage, what to do when you buy the phone, where the amounts go on T2125, how they fit with a home office claim, and GST/HST input tax credits. Every rule comes from canada.ca, and the pages are listed at the end.",
      },
      {
        type: "h2",
        text: "Can I Deduct My Cell Phone and Internet If I'm Self-Employed?",
      },
      {
        type: "p",
        text: "Yes, the business part. T4002 says you can deduct expenses for telephone and utilities if you incurred them to earn income, and that you can deduct the percentage of airtime expenses for a cellphone you use to earn your business income. In practice that means the share of your monthly plan that goes to business calls, texts and data.",
      },
      {
        type: "p",
        text: "For a home landline the rules are stricter. T4002 says not to deduct the basic monthly rate of your home telephone, but you can deduct long distance calls you made on it for your business. If you have a separate telephone for business calls only, you can deduct its basic monthly rate in full. A second line or a second phone used only for work is therefore the cleanest claim.",
      },
      {
        type: "p",
        text: "Home internet is not named in T4002. The same business-part rule applies: deduct the share you use to earn income, and keep the personal share out. If you lease a cellular telephone rather than buy it, T4002 lets you deduct the percentage of the lease costs that reasonably relates to earning your business income.",
        link: {
          label: "See the other costs you can deduct as a sole proprietor.",
          href: article("self-employed-tax-deductions-canada"),
        },
      },
      {
        type: "h2",
        text: "How Do I Work Out the Business Use of My Phone?",
      },
      {
        type: "p",
        text: "The CRA doesn't set a fixed method for the self-employed. T4002 asks for the percentage of airtime that reasonably relates to earning your income, so the method is yours, as long as it is reasonable and you can show how you got there. For GST/HST, the CRA says the method you use to work out the percentage has to be fair and reasonable, and used consistently throughout the year.",
      },
      {
        type: "p",
        text: "One practical approach is to pick a representative billing period, such as one to three ordinary months, and go through the itemized bill. Count the business calls, texts and data, divide by the total, and apply that percentage to the year. Repeat it if your work changes. For internet, a reasonable basis might be the hours the connection serves your business, or the share of data your work uses; again, the CRA doesn't prescribe one.",
      },
      {
        type: "p",
        text: "Keep what supports the number: the bills, the period you sampled, and your notes or call and data logs. The CRA expects employees claiming phone costs to be able to show the minutes or data used for work, which is a sensible standard to meet as a self-employed person too. Records and supporting documents generally have to be kept for six years from the end of the last tax year they relate to.",
      },
      {
        type: "h2",
        text: "Can I Deduct the Cost of a New Phone?",
      },
      {
        type: "p",
        text: "Not as an expense. T4002 says that if you buy a computer, cellular telephone, fax machine or other such equipment, you cannot deduct the cost. You can deduct the portion of capital cost allowance (CCA), and of interest on money borrowed to buy it, that reasonably relates to earning your business income.",
        link: {
          label: "Read our guide to capital cost allowance for the self-employed.",
          href: article("capital-cost-allowance-self-employed-canada"),
        },
      },
      {
        type: "p",
        text: "Chapter 4 of T4002 puts electronic communications equipment, such as electronic telephone equipment, in Class 8, with a CCA rate of 20%. Class 12, the 100% class for small tools under $500, specifically excludes electronic communication devices, so a low-cost phone is not written off in one year that way. In the year you buy it, you can usually claim CCA on only half of your net additions to a class, unless an accelerated incentive applies, and you include only the business part.",
        link: {
          label: "See how CCA works on Form T2125, line by line.",
          href: article("t2125-form-guide-canada"),
        },
      },
      {
        type: "h2",
        text: "Where Does an Internet Expense Go on T2125?",
      },
      {
        type: "p",
        text: "T4002 places telephone costs on line 9220, Utilities, which covers telephone and utilities such as gas, oil, electricity, water and cable used to earn income, along with cellphone airtime. T4002 does not name a line for internet, and line 9220 is the closest description. Phone lease costs are described under line 9270, Other expenses. CCA on a phone you bought goes on line 9936.",
      },
      {
        type: "p",
        text: "Whatever line you use, enter only the business part, and if you are a GST/HST registrant, enter it net of the input tax credit you claim for the same tax.",
      },
      {
        type: "h2",
        text: "Is Internet Part of the Home Office Deduction?",
      },
      {
        type: "p",
        text: "For a self-employed person, the CRA's list for line 9945, Business-use-of-home expenses, names heating, home insurance, electricity, cleaning materials, property taxes, mortgage interest and CCA. It does not mention internet or telephone. T4002 also says the expenses you claim on line 9945 cannot be claimed anywhere else on the form.",
      },
      {
        type: "p",
        text: "So claim your internet and phone once, at their own business share, and do not also run them through the workspace area calculation. If your home office claim is limited because the space does not qualify or your business has no income to absorb it, that does not change how you claim the phone and internet.",
        link: {
          label: "Read our home office deduction guide.",
          href: article("home-office-deduction-canadian-freelancers"),
        },
      },
      {
        type: "h2",
        text: "Can I Claim GST/HST Input Tax Credits on Phone and Internet Bills?",
      },
      {
        type: "p",
        text: "If you are registered for GST/HST, yes, for the business share. For operating expenses, the CRA's chart allows a full input tax credit when 90% or more of the use is in your commercial activities, a credit equal to the percentage of use between 10% and 90%, and no input tax credit when use is 10% or less.",
      },
      {
        type: "p",
        text: "A phone you buy is capital personal property, which follows a different chart. For individuals, more than 50% commercial use gives a full input tax credit, and 50% or less gives none. When you claim an input tax credit, T4002 says to reduce the business expense on T2125 by the amount of the credit.",
        link: {
          label: "Read our guide to tracking GST/HST on expenses.",
          href: article("track-gst-hst-business-expenses"),
        },
      },
      {
        type: "h2",
        text: "How Much Can I Claim? A Worked Example",
      },
      {
        type: "p",
        text: "Hypothetical example: a self-employed bookkeeper who is not registered for GST/HST pays $80 a month for a cell phone plan and $70 a month for home internet. Three ordinary billing months show that 60% of the phone use and 40% of the internet use is for clients.",
      },
      {
        type: "ul",
        items: [
          "Phone plan: $960 a year × 60% = $576",
          "Home internet: $840 a year × 40% = $336",
          "Total on line 9220: $912",
          "Phone bought for $1,000: no expense; CCA in Class 8, business part only, on line 9936",
        ],
      },
      {
        type: "p",
        text: "If the same bookkeeper were a registrant and paid $100 of GST/HST on the year's phone bills, 60% use falls in the 10% to 90% band, so the input tax credit would be $60, and the phone expense on T2125 would be reduced by that $60.",
      },
      {
        type: "h2",
        text: "What If I'm an Employee, Not Self-Employed?",
      },
      {
        type: "p",
        text: "Employees follow different rules on line 22900. A salaried or commissioned employee can claim a basic cell phone plan only if the cost is reasonable, it is reasonably split between employment and personal use, and they can show the minutes or data used for work; connection and licence fees are not claimable. Many line 22900 claims also require a copy of Form T2200 completed by the employer. Form T2200 does not apply to the self-employed.",
      },
      {
        type: "h2",
        text: "Frequently Asked Questions",
      },
      {
        type: "faq",
        q: "Can I deduct my cell phone if I'm self-employed in Canada?",
        a: "You can deduct the percentage of your cell phone airtime that you use to earn business income, on line 9220 of Form T2125. A separate phone or line used only for business can be deducted in full. The phone itself is claimed through capital cost allowance.",
      },
      {
        type: "faq",
        q: "Can I claim my home internet as a business expense?",
        a: "Yes, the business share. T4002 does not name a line for internet; line 9220, Utilities, is the closest description. Enter only the part you use to earn income and keep the bills that support it.",
      },
      {
        type: "faq",
        q: "Can I write off a new phone in the year I buy it?",
        a: "No. T4002 says you cannot deduct the cost of a cellular telephone you buy. You claim capital cost allowance instead, and Class 12's under-$500 rule excludes electronic communication devices.",
      },
      {
        type: "faq",
        q: "What evidence does the CRA expect for my business-use percentage?",
        a: "The CRA doesn't set a fixed method for the self-employed, but the percentage has to be reasonable and supportable. Keep your bills, the billing period you used to work it out, and any call or data logs, for six years.",
      },
      {
        type: "faq",
        q: "Can I include internet in my home office claim and on line 9220?",
        a: "No. The CRA's business-use-of-home list does not include internet or telephone, and amounts claimed on line 9945 cannot be claimed anywhere else on the form. Claim each cost once.",
      },
      {
        type: "sources",
        links: [
          SRC.t4002Expenses,
          SRC.t4002Cca,
          SRC.homeUse,
          SRC.itcEligibility,
          SRC.itcUse,
          SRC.line22900,
          SRC.retention,
        ],
        checked: CHECKED,
      },
    ],
  },
];
