/**
 * The 50% limit on meals and entertainment for the self-employed (CA only):
 * one guide in the Tax Deductions category, added 2026-12-20. Appended to
 * ARTICLES in src/lib/articles.ts. Every percentage and rule below was read on
 * the canada.ca pages in its sources block on December 20, 2026. Section 67.1
 * of the Income Tax Act is described the way the CRA describes it: on the
 * line 8523 page, in Guide T4002, and in Interpretation Bulletin IT-518R,
 * which the CRA has archived but which T4002 and the line 8523 page still
 * point to. Where canada.ca is silent (client gifts other than restaurant gift
 * certificates, a meal-specific record list on a current page), the text says
 * so. The worked example is hypothetical and labelled that way.
 */
import type { Article } from "@/lib/articles";

const CRA = "https://www.canada.ca/en/revenue-agency/services";
const T2125 = `${CRA}/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/completing-form-t2125`;
const GST = `${CRA}/tax/businesses/topics/gst-hst-businesses`;
const RECORDS = `${CRA}/tax/businesses/topics/keeping-records`;

const SRC = {
  line8523: {
    label: "Line 8523 – Meals and entertainment",
    href: `${T2125}/line-8523-meals-entertainment-allowable-part-only.html`,
  },
  t4002: {
    label: "T4002, Chapter 3 – Expenses (line 8523 and convention expenses)",
    href: `${CRA}/forms-publications/publications/t4002/t4002-5.html`,
  },
  it518: {
    label: "IT-518R (archived), Food, Beverages and Entertainment Expenses",
    href: `${CRA}/forms-publications/publications/it518r/archived-food-beverages-entertainment-expenses.html`,
  },
  rc4022: {
    label: "RC4022, General Information for GST/HST Registrants (meal and entertainment expenses)",
    href: `${CRA}/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html`,
  },
  itcEligibility: {
    label: "Calculate input tax credits: ITC eligibility percentage",
    href: `${GST}/calculate-prepare-report/input-tax-credit/calculate-eligibility-percentage.html`,
  },
  rate: {
    label: "Charge and collect the GST/HST: which rate to charge",
    href: `${GST}/charge-collect-which-rate.html`,
  },
  records: {
    label: "What records to keep and who has to keep them",
    href: `${RECORDS}/what-records-who-keep-them.html`,
  },
  retention: {
    label:
      "Where to keep your records, for how long and how to request permission to destroy them early",
    href: `${RECORDS}/where-keep-your-records-long-request-permission-destroy-them-early.html`,
  },
};

const CHECKED =
  "All read on canada.ca on December 20, 2026. IT-518R is an archived bulletin that the CRA no longer updates; it is cited because Guide T4002 and the line 8523 page still refer to it. This is general information, not tax advice.";

const article = (slug: string) => `/articles/${slug}`;

export const MEALS_ARTICLES: Article[] = [
  {
    slug: "meals-entertainment-50-percent-rule-canada",
    title: "Meals and Entertainment 50% Rule in Canada (2026)",
    displayTitle: "The Meals and Entertainment 50% Rule in Canada for the Self-Employed",
    excerpt:
      "The meals and entertainment 50% rule in Canada explained: what you can claim on line 8523, the CRA's exceptions, and the 50% limit on GST/HST ITCs.",
    category: "Tax Deductions",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    image: {
      path: "/articles/meals-entertainment-50-percent-rule-canada.webp",
      width: 1280,
      height: 720,
      alt: "Plated restaurant meal with glasses of red wine and water on a white tablecloth, a meal claimed under the 50% rule",
    },
    tags: [
      "meals and entertainment",
      "50% rule",
      "line 8523",
      "client meals",
      "input tax credits",
      "GST/HST",
      "T2125",
      "self-employed",
    ],
    relatedSlugs: [
      "self-employed-tax-deductions-canada",
      "t2125-form-guide-canada",
      "track-gst-hst-business-expenses",
    ],
    quickAnswer:
      "Under the meals and entertainment 50% rule in Canada, a self-employed person can deduct at most 50% of the lesser of what they spent on food, beverages and entertainment and a reasonable amount, on T2125 line 8523. The CRA lists a few exceptions, such as meals billed to a client. GST/HST registrants claim 50% of the tax as ITCs.",
    receiptOneHelps: {
      items: [
        "Photograph a paper receipt, or forward an e-mailed receipt to your own ReceiptOne address, right after the meal, so the date, amount and tax are on file.",
        "Your T2125 report groups your expenses by T2125 line for you or your accountant.",
        "Export your records as a PDF or CSV file for your accountant.",
      ],
      link: { label: "See how ReceiptOne works.", href: "/ca" },
    },
    body: [
      {
        type: "p",
        text: "A lunch with a client or tickets to a game for a customer are ordinary costs of finding work. Section 67.1 of the Income Tax Act, as the CRA describes it, caps the deduction for them at half of what you spend.",
      },
      {
        type: "p",
        text: "This guide covers the meals and entertainment 50% rule for self-employed Canadians: what counts, the CRA's exceptions, client meals, GST/HST input tax credits, records and a worked example. Every rule comes from canada.ca, listed at the end.",
      },
      {
        type: "h2",
        text: "What Is the 50% Rule for Meals and Entertainment in Canada?",
      },
      {
        type: "p",
        text: "The CRA's page for line 8523 of Form T2125 says the maximum you can claim for food, beverages and entertainment expenses is 50% of the lesser of the amount you incurred and an amount that is reasonable in the circumstances. You calculate the allowable part for business use and enter only that part on line 8523.",
      },
      {
        type: "p",
        text: "The same limits apply to the cost of your meals when you travel or go to a convention, conference or similar event. Travel meals are claimed with your other travel costs on line 9200, but T4002 says the 50% limit applies to them in most cases. The CRA's archived bulletin IT-518R adds that the limit covers the related taxes and tips, not just the food.",
        link: {
          label: "See the other costs you can deduct as a sole proprietor.",
          href: article("self-employed-tax-deductions-canada"),
        },
      },
      {
        type: "h2",
        text: "What Counts as Meals and Entertainment for the CRA?",
      },
      {
        type: "p",
        text: "Food and beverages are the obvious part. For entertainment, the line 8523 page lists tickets and entrance fees to an entertainment or sporting event, gratuities, cover charges and room rentals such as hospitality suites. IT-518R adds private boxes at sports facilities, a cruise, admission to a fashion show, and entertaining guests at night clubs, athletic, social and sporting clubs, and on vacation and similar trips.",
      },
      {
        type: "p",
        text: "Meals included in an airplane, train or bus ticket are not treated as food or beverages; meals bought separately are. When a convention fee includes food, beverages or entertainment that the organizer does not show separately, T4002 has you subtract $50 for each day those are provided. That $50 a day is your meal and entertainment expense, and the 50% limit applies to it.",
      },
      {
        type: "h2",
        text: "Are There Exceptions to the 50% Limit?",
      },
      {
        type: "p",
        text: "Yes, but only the ones the CRA lists. The line 8523 page and T4002 give the same list:",
      },
      {
        type: "table",
        caption: "Exceptions to the 50% limit listed by the CRA (line 8523 page and Guide T4002)",
        headers: ["Situation", "Deductible share", "Condition"],
        rows: [
          [
            "Billed to a client",
            "Full amount",
            "You bill the client or customer for the meal and entertainment costs and show them on the bill",
          ],
          [
            "Food or entertainment is your business",
            "Full amount",
            "Your business regularly provides food, beverages or entertainment to customers for compensation, such as a restaurant or hotel",
          ],
          [
            "Office party for all employees",
            "Full amount",
            "You invite all your employees from a particular location; up to six such events a year",
          ],
          [
            "Charity fund-raiser",
            "Full amount",
            "The event was mainly for the benefit of a registered charity",
          ],
          [
            "Employee income or remote work site",
            "Full amount",
            "The amount is included in an employee's income, or would be except for a remote or special work location at least 30 km from an urban centre of 40,000 or more",
          ],
          [
            "Construction work camp",
            "Full amount",
            "Meals for employees housed at a temporary work camp built to serve a construction site",
          ],
          [
            "Long-haul truck drivers",
            "80%",
            "Food and beverages consumed during an eligible travel period",
          ],
        ],
      },
      {
        type: "p",
        text: "For a sole proprietor without staff, the billed-to-client exception is usually the only one that applies. The office party, remote site and work camp exceptions all depend on employees, and IT-518R says an event aimed only at the owners does not qualify. The truck driver rate needs an eligible travel period: at least 24 continuous hours away from the municipality where the driver lives, driving a long-haul truck that carries goods to or from a place at least 160 kilometres away.",
      },
      {
        type: "p",
        text: "The same page has one more rule: self-employed foot and bicycle couriers and rickshaw drivers can deduct a flat $23 a day for the extra food and beverages an eight-hour working day requires, backed by logbooks. T4002 also has separate rules for fishers who feed their crew.",
      },
      {
        type: "h2",
        text: "Is a Client Lunch Tax Deductible in Canada?",
      },
      {
        type: "p",
        text: "Yes, at 50%, if the lunch was to earn business income and the cost was reasonable. IT-518R says you must be prepared to show that an entertainment expense was incurred to earn income. The deduction is half of the bill, including tax and tip.",
      },
      {
        type: "p",
        text: "The full amount is deductible only if you bill the client for the meal and show it on your bill. IT-518R gives the example of a self-employed person who bills a client for reasonable meals while away from home and identifies them on the account: the self-employed person deducts the meals in full, and the 50% limit then applies to the client instead.",
        link: {
          label: "See where line 8523 sits on Form T2125.",
          href: article("t2125-form-guide-canada"),
        },
      },
      {
        type: "h2",
        text: "Can I Deduct My Own Meals If I'm Self-Employed?",
      },
      {
        type: "p",
        text: "Usually not. T4002 says you cannot deduct personal expenses, and IT-518R says expenses that are personal in nature are not deductible, other than those you incur while away from home in the course of carrying on business. Neither T4002 nor the line 8523 page lists a deduction for an ordinary lunch you eat on a working day at your usual place of business.",
      },
      {
        type: "p",
        text: "Meals on a business trip are the main exception, still at 50%. The $23 daily flat rate is only for the couriers and rickshaw drivers the CRA names.",
      },
      {
        type: "h2",
        text: "How Does the 50% Limit Affect GST/HST Input Tax Credits?",
      },
      {
        type: "p",
        text: "The input tax credit follows the income tax limit. RC4022 says that when the deduction for income tax purposes is limited to 50% of the cost of meals and entertainment, you can claim 50% of the GST/HST you pay on those expenses as ITCs. The CRA's ITC eligibility chart gives 50% for most businesses and 80% for long-haul truck drivers.",
      },
      {
        type: "p",
        text: "RC4022 gives two methods. Claim 50% of the actual GST/HST in each reporting period, with no adjustment later. Or claim 100% during your fiscal year and add back the excess on line 104: monthly and quarterly filers in the first reporting period of the next fiscal year, annual filers in that year's return. Under the quick method, you claim no ITCs on operating expenses.",
      },
      {
        type: "p",
        text: "T4002 then has you reduce the business expense by any ITC you claim, so the amount that goes on line 8523 is based on the cost after the ITC.",
        link: {
          label: "Read our guide to tracking GST/HST on business expenses.",
          href: article("track-gst-hst-business-expenses"),
        },
      },
      {
        type: "h2",
        text: "What Records Should I Keep for Meal Expenses?",
      },
      {
        type: "p",
        text: "Keep the receipt. The CRA's current records page lists purchase receipts and credit card receipts among the records a business must keep, and you must generally keep them for six years from the end of the last tax year they relate to.",
      },
      {
        type: "p",
        text: "For meals and entertainment, the most specific guidance is in IT-518R: keep the names and business addresses of the customers or other people you entertained, with the places, dates, times and amounts, supported by the vouchers you can reasonably obtain. The CRA's current pages do not repeat that list; noting the guests and the purpose on each receipt covers it.",
        link: {
          label: "Read our guide to the CRA's rules for receipts.",
          href: article("cra-receipt-rules-canada"),
        },
      },
      {
        type: "h2",
        text: "Are Client Gifts Meals and Entertainment?",
      },
      {
        type: "p",
        text: "Only one kind is addressed. IT-518R says the cost of a restaurant gift certificate is an expense for food or beverages and is subject to the 50% limit. The line 8523 page and T4002 do not cover other client gifts, such as a bottle of wine or a gift basket, and canada.ca's pages for the self-employed have no specific rule for them. The general rule then applies: T4002 lets you deduct a reasonable current expense you incur to earn income.",
      },
      {
        type: "h2",
        text: "What Are the Most Common Meal Expense Mistakes?",
      },
      {
        type: "ul",
        items: [
          "Claiming 100% of a client meal you did not bill to the client. The full amount needs the meal on your bill.",
          "Leaving out the tax and tip. They are part of the cost, and IT-518R puts them under the same 50% limit.",
          "Claiming the full GST/HST as an ITC and forgetting the once-a-year adjustment.",
          "Treating a meal with a client, or a dinner for the owners only, as an office party. That exception needs all the employees at a location.",
          "Deducting the whole convention fee when it includes meals. Subtract $50 a day and claim that at 50%.",
          "Writing nothing on the receipt. Without the guests and the purpose, it is hard to show the meal was for business.",
        ],
      },
      {
        type: "h2",
        text: "How Much Can I Deduct on a $100 Restaurant Bill? A Worked Example",
      },
      {
        type: "p",
        text: "Hypothetical example: a consultant in Ontario takes a client to lunch to plan a project. The bill is $100 plus 13% HST, or $113, with no tip, and the consultant does not bill the meal back.",
      },
      {
        type: "ul",
        items: [
          "Not registered for GST/HST: the cost is $113, so $113 × 50% = $56.50 goes on line 8523.",
          "Registered, claiming 50% each period: the ITC is $13 × 50% = $6.50. The cost after the ITC is $113 − $6.50 = $106.50, so $106.50 × 50% = $53.25 goes on line 8523.",
          "Registered, claiming 100% during the year: the consultant claims $13 as an ITC now and adds back $6.50 in the annual adjustment, ending at the same $6.50 ITC and the same $53.25 deduction.",
          "Either way, the consultant writes the client's name and the purpose on the receipt.",
        ],
      },
      {
        type: "h2",
        text: "Frequently Asked Questions",
      },
      {
        type: "faq",
        q: "Can I deduct 100% of a meal with a client?",
        a: "Only if you bill the client for the meal and show it on your bill, or another exception the CRA lists applies. Otherwise the deduction is 50% of the lesser of the cost and a reasonable amount, on line 8523.",
      },
      {
        type: "faq",
        q: "Do tips and taxes count toward the 50% limit?",
        a: "Yes. The CRA's archived bulletin IT-518R says the limit applies to the related taxes and tips, and the line 8523 page lists gratuities among entertainment expenses.",
      },
      {
        type: "faq",
        q: "What line of Form T2125 do meals go on?",
        a: "Line 8523, Meals and entertainment, at the allowable part only. Meals on business trips go with your travel costs on line 9200, and the 50% limit applies to them in most cases.",
      },
      {
        type: "faq",
        q: "Can I claim all the GST/HST on a business meal as an input tax credit?",
        a: "Not in the end. You can claim 50% of the GST/HST in each period, or claim 100% during the year and add back the excess once a year. Long-haul truck drivers use 80%.",
      },
      {
        type: "faq",
        q: "Does the six-events-a-year exception apply to a sole proprietor?",
        a: "Only if you have employees. It covers an office party or similar event to which you invite all your employees from a particular location, up to six a year. IT-518R says an event aimed only at the owners does not qualify.",
      },
      {
        type: "sources",
        links: [
          SRC.line8523,
          SRC.t4002,
          SRC.it518,
          SRC.rc4022,
          SRC.itcEligibility,
          SRC.rate,
          SRC.records,
          SRC.retention,
        ],
        checked: CHECKED,
      },
    ],
  },
];
