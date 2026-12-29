/**
 * The CRA per-kilometre (automobile allowance) rate and why the self-employed
 * generally do not use it (CA only): one guide in the Mileage & Auto category,
 * added 2026-12-19. Appended to ARTICLES in src/lib/articles.ts. Every rule and
 * number below was read on the canada.ca pages listed in its sources block on
 * December 19, 2026. The worked example is hypothetical and labelled that way.
 *
 * RATE YEAR: updated 2026-12-23 with the 2027 rates the Department of Finance
 * announced on December 22, 2026. For the next year's rates (usually announced
 * in December or January), add a year to ALLOWANCE_RATES and update the text
 * that names "2027", the table, the FAQ, the sources and the CHECKED line,
 * then tests/mileage-rate-article.test.ts and the French twin.
 */
import type { Article } from "@/lib/articles";

/** Reasonable per-kilometre allowance rates by the year the kilometres are
 * driven (Income Tax Regulations s. 7306), from the Finance releases of
 * December 22, 2026 (2027) and January 14, 2026 (2026, and the 2025 rates). */
export const ALLOWANCE_RATES = {
  2027: {
    provinces: { first5000: "77¢", after: "71¢" },
    territories: { first5000: "81¢", after: "75¢" },
  },
  2026: {
    provinces: { first5000: "73¢", after: "67¢" },
    territories: { first5000: "77¢", after: "71¢" },
  },
  2025: {
    provinces: { first5000: "72¢", after: "66¢" },
    territories: { first5000: "76¢", after: "70¢" },
  },
} as const;

const CRA = "https://www.canada.ca/en/revenue-agency";
const SOLE = `${CRA}/services/tax/businesses/topics/sole-proprietorships-partnerships`;
const T2125 = `${SOLE}/report-business-income-expenses/completing-form-t2125`;

const SRC = {
  finance2027: {
    label:
      "Department of Finance: Government Announces the 2027 Automobile Deduction Limits and Expense Benefit Rates for Businesses (December 22, 2026)",
    href: "https://www.canada.ca/en/department-finance/news/2026/12/government-announces-the-2027-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html",
  },
  finance2026: {
    label:
      "Department of Finance: Government Announces the 2026 Automobile Deduction Limits and Expense Benefit Rates for Businesses (January 14, 2026)",
    href: "https://www.canada.ca/en/department-finance/news/2026/01/government-announces-the-2026-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html",
  },
  allowances: {
    label: "Automobile and motor vehicle allowances (reasonable per-kilometre rates)",
    href: `${CRA}/services/tax/businesses/topics/payroll/benefits-allowances/automobile/automobile-motor-vehicle-allowances.html`,
  },
  line22900: {
    label: "Line 22900 – Other employment expenses",
    href: `${CRA}/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses.html`,
  },
  t4002Expenses: {
    label: "T4002, Chapter 3 – Expenses (line 9281)",
    href: `${CRA}/services/forms-publications/publications/t4002/t4002-5.html`,
  },
  vehicleExpenses: {
    label: "Motor vehicle expenses (not including CCA)",
    href: `${T2125}/motor-vehicle-expenses-including.html`,
  },
  calculating: {
    label: "Calculating motor vehicle expenses",
    href: `${T2125}/calculating-motor-vehicle-expenses.html`,
  },
  records: {
    label: "Motor vehicle records",
    href: `${SOLE}/business-expenses/motor-vehicle-expenses/motor-vehicle-records.html`,
  },
};

const CHECKED =
  "The 2027 figures were read in the Department of Finance release on December 23, 2026; the other pages were read on canada.ca on December 19, 2026. This is general information, not tax advice.";

const article = (slug: string) => `/articles/${slug}`;
const R = ALLOWANCE_RATES;
const P = R[2027].provinces;
const T = R[2027].territories;

export const MILEAGE_RATE_ARTICLES: Article[] = [
  {
    slug: "cra-mileage-rate-canada",
    title: "CRA Mileage Rate 2027: 77¢/km, Then 71¢ (Official)",
    // The one display title with a year: the H1 carries the primary keyword
    // "CRA mileage rate 2027" (SEO pass, 2026-12-19). See
    // tests/article-display-titles.test.ts.
    displayTitle: "CRA Mileage Rate 2027: What It Is and Who Can Use It",
    excerpt:
      "CRA mileage rate 2027: 77¢/km for the first 5,000 km, then 71¢, for employer allowances. Self-employed people claim actual vehicle costs instead.",
    category: "Mileage & Auto",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-29",
    updatedLabel: "Updated December 29, 2026",
    image: {
      path: "/articles/cra-mileage-rate-canada.webp",
      width: 1280,
      height: 720,
      alt: "Car dashboard with a km/h speedometer and an odometer counting the kilometres a CRA mileage rate applies to",
    },
    tags: [
      "CRA mileage rate",
      "CRA per km rate",
      "automobile allowance rates",
      "vehicle expenses",
      "logbook",
      "T2125",
      "CRA",
      "self-employed",
    ],
    clusterName: "Mileage & Vehicle Deductions",
    relatedSlugs: [
      "mileage-deduction-canada-freelancers",
      "tax-deductions-rideshare-delivery-drivers-canada",
      "mileage-tracking-apps-canada",
    ],
    quickAnswer: `The CRA mileage rate for 2027 is ${P.first5000} per km for the first 5,000 km and ${P.after} after that in the provinces, and ${T.first5000} and ${T.after} in the territories. The Department of Finance announced it on December 22, 2026; it takes effect January 1, 2027. It caps tax-free employer allowances; self-employed people claim actual vehicle costs.`,
    receiptOneHelps: {
      items: [
        "Turn on trip tracking and the app records your trips by GPS in the background; tag each one business or personal. Enter your vehicle's odometer readings to get your total kilometres.",
        "Photograph gas, insurance and repair receipts when you pay, upload an image or PDF, or forward an e-mail receipt to your own ReceiptOne address.",
        "Your T2125 report fills in the kilometres for Chart A: business kilometres, total kilometres and business-use percentage.",
      ],
      link: { label: "See how ReceiptOne works.", href: "/ca" },
    },
    body: [
      {
        type: "p",
        text: "The CRA mileage rate, also called the CRA kilometre rate, changes every January. It sets how much an employer can pay an employee, tax-free, for each kilometre the employee drives their own car for work. That use is narrower than many people assume.",
      },
      {
        type: "p",
        text: "If you are a sole proprietor, a freelancer or a contractor, the rate is not how you claim your car. This guide gives the current figures, explains who uses the rate, what the self-employed claim instead, and the logbook that supports it. Every rule and figure comes from canada.ca, and the pages are listed at the end.",
      },
      {
        type: "h2",
        text: "What Is the CRA Mileage Rate for 2027?",
      },
      {
        type: "p",
        text: `For 2027, the rate is ${P.first5000} per kilometre for the first 5,000 km and ${P.after} for each additional kilometre in the provinces, and ${T.first5000} and ${T.after} in the territories. The Department of Finance announced these rates on December 22, 2026, and they take effect on January 1, 2027.`,
        link: {
          label: "Read the official announcement.",
          href: SRC.finance2027.href,
        },
      },
      {
        type: "p",
        text: `Kilometres driven in 2026 use the 2026 rates, ${R[2026].provinces.first5000} and ${R[2026].provinces.after} in the provinces, including in the return you file in spring 2027. The 2027 rates are only for kilometres driven on or after January 1, 2027.`,
      },
      {
        type: "table",
        caption: "CRA per km rate for 2027, 2026 and 2025, by the year the kilometres are driven",
        headers: ["Where and distance", "2027", "2026", "2025"],
        rows: [
          [
            "Provinces, first 5,000 km",
            P.first5000,
            R[2026].provinces.first5000,
            R[2025].provinces.first5000,
          ],
          [
            "Provinces, each additional km",
            P.after,
            R[2026].provinces.after,
            R[2025].provinces.after,
          ],
          [
            "Territories, first 5,000 km",
            T.first5000,
            R[2026].territories.first5000,
            R[2025].territories.first5000,
          ],
          [
            "Territories, each additional km",
            T.after,
            R[2026].territories.after,
            R[2025].territories.after,
          ],
        ],
      },
      {
        type: "p",
        text: "The territories (Yukon, the Northwest Territories and Nunavut) get 4 cents more per kilometre at both tiers. Each 2027 figure is 4 cents higher than in 2026. The higher rate covers the first 5,000 kilometres driven, and the lower rate applies to each additional kilometre.",
      },
      {
        type: "p",
        text: "Two other numbers from the same Finance release are easy to confuse with the allowance rate. The operating expense benefit rate, 36 cents per kilometre for 2027 (33 cents for employees whose main job is selling or leasing automobiles), up from 34 and 31 cents in 2026, is used to work out an employee's taxable benefit when the employer pays the operating costs of a car it provides. It is not an allowance rate. The release also sets the vehicle limits that do apply to the self-employed: the capital cost ceiling for Class 10.1 passenger vehicles rises to $40,000 before tax for vehicles acquired on or after January 1, 2027, from $39,000 in 2026. Three limits do not change: $61,000 before tax for Class 54 zero-emission passenger vehicles, $1,100 a month before tax for deductible leasing costs on new leases and $350 a month for interest on new car loans.",
      },
      {
        type: "h2",
        text: "Who Uses the CRA Per Km Rate?",
      },
      {
        type: "p",
        text: "The CRA defines an allowance as any payment that employees receive from an employer for using their own vehicle for work, on top of their salary or wages, without having to account for its use.",
      },
      {
        type: "p",
        text: "Such an allowance may not be taxable for the employee. The CRA's payroll page sets three conditions, and all must be met: the allowance is based only on business kilometres driven in the course of employment duties, the per-kilometre rate is reasonable, and the employer did not also reimburse the employee for expenses related to the same use of the vehicle. Reimbursing supplementary business insurance does not count against that last condition.",
      },
      {
        type: "p",
        text: "What counts as reasonable? The CRA generally considers an allowance reasonable when it is based on the per-kilometre rates prescribed in section 7306 of the Income Tax Regulations. Those prescribed rates are what people mean by the CRA mileage rate. The Department of Finance describes them as the limit on the deduction of tax-exempt allowances paid by employers to employees who use their personal vehicle for business purposes.",
      },
      {
        type: "h3",
        text: "When is an automobile allowance taxable?",
      },
      {
        type: "p",
        text: "The CRA lists situations where an allowance is taxable and must be included in the employee's income: a per-kilometre rate that is too high or too low to be reasonable, a flat-rate allowance not based on the number of kilometres driven, or a flat rate combined with a reasonable per-kilometre rate for the same use of the vehicle. A flat monthly car allowance cannot be averaged out at year end to turn it into a per-kilometre one.",
      },
      {
        type: "p",
        text: "For the employee, the trade-off matters. The CRA's line 22900 page says a salaried employee can deduct motor vehicle expenses only if, among other conditions, the contract of employment required them to pay their own vehicle costs and they did not receive a non-taxable allowance for motor vehicle expenses. The employer must also complete Form T2200. A tax-free allowance and an employee's own vehicle deduction do not go together.",
      },
      {
        type: "h2",
        text: "Can Self-Employed People Use the CRA Per Km Rate?",
      },
      {
        type: "p",
        text: "Generally, no. The prescribed rate is built around an employer paying an employee. A sole proprietor has no employer to pay them an allowance, so there is nothing for the rate to cap. The CRA's pages for sole proprietors set out a different method, and none of them gives a per-kilometre rate, so there is no CRA mileage rate for the self-employed to claim. You deduct actual costs, and a logbook shows the business share.",
        link: {
          label: "Start your logbook with our free mileage log template.",
          href: "/ca/mileage-log-template",
        },
      },
      {
        type: "p",
        text: "Guide T4002 says you can deduct expenses you incur to run a motor vehicle you use to earn business income, on line 9281 of Form T2125. If you use the vehicle for both business and personal driving, you claim part of the total operating expenses, and you fill in Chart A on the form to work out how much. The deductible expenses listed are:",
        link: {
          label: "See how Form T2125 works, line by line.",
          href: article("t2125-form-guide-canada"),
        },
      },
      {
        type: "ul",
        items: [
          "licence and registration fees",
          "fuel and oil costs",
          "electricity costs for zero-emission vehicles",
          "insurance",
          "interest on money borrowed to buy a motor vehicle",
          "maintenance and repairs",
          "leasing costs",
        ],
      },
      {
        type: "p",
        text: "The business part is your business kilometres divided by your total kilometres, multiplied by those expenses. The CRA's T2125 page adds that you can deduct the full amount of parking fees related to your business activities and of supplementary business insurance, rather than only the business share. The vehicle itself is not an expense: you claim capital cost allowance on line 9936, at the same business-use share.",
        link: {
          label: "Read our full guide to mileage and vehicle deductions.",
          href: article("mileage-deduction-canada-freelancers"),
        },
      },
      {
        type: "p",
        text: "If you have incorporated and your corporation employs you, the position is different: the corporation is your employer, and the allowance rules above are the ones to look at. Ask your accountant how they apply to you.",
      },
      {
        type: "h2",
        text: "What Can You Deduct Instead? A Worked Example",
      },
      {
        type: "p",
        text: "Hypothetical example: a self-employed consultant in Ontario drives 25,000 km in 2026. Her logbook shows 10,000 km for business, so her business use is 10,000 ÷ 25,000 = 40%. Her vehicle costs for the year:",
      },
      {
        type: "ul",
        items: [
          "Fuel: $2,800",
          "Insurance: $2,000",
          "Maintenance and repairs: $1,000",
          "Licence and registration: $200",
          "Total: $6,000 × 40% = $2,400 on line 9281",
          "Business parking: $300, deducted in full, bringing the claim to $2,700",
        ],
      },
      {
        type: "p",
        text: "Capital cost allowance on the car would be calculated separately and also reduced to 40%. For comparison only, an employee driving the same 10,000 business kilometres could receive at most 5,000 × $0.73 + 5,000 × $0.67 = $7,000 as a tax-free allowance at the 2026 provincial rates. That figure is not available to her as a deduction. It shows why the two numbers should not be mixed: one is a payment from an employer, the other is the business share of what the car cost her.",
      },
      {
        type: "h2",
        text: "What Logbook Does the CRA Expect?",
      },
      {
        type: "p",
        text: "Your business-use percentage is only as good as the record behind it. The CRA says the best evidence is an accurate logbook of business travel kept for the entire year. For each business trip, it asks you to record the date, the destination, the purpose and the number of kilometres driven. Record each vehicle's odometer reading at the start and end of your fiscal period, which gives you total kilometres.",
      },
      {
        type: "p",
        text: "After one full year of logging, which sets a base year, you can keep a logbook for a three-month sample period in later years. The sample stands in for the year only if the result is within 10% of the base year. The base-year logbook must be kept for six years from the end of the last tax year it is used for.",
        link: {
          label: "Download a free CRA mileage log template.",
          href: "/ca/mileage-log-template",
        },
      },
      {
        type: "p",
        text: "Drive for a rideshare or delivery app? The same vehicle rules apply, with a few extra points on GST/HST and platform fees.",
        link: {
          label: "Read our guide to tax deductions for rideshare and delivery drivers.",
          href: article("tax-deductions-rideshare-delivery-drivers-canada"),
        },
      },
      {
        type: "h2",
        text: "Frequently Asked Questions",
      },
      {
        type: "faq",
        q: "What is the CRA kilometre rate in the territories?",
        a: "For 2027 it is 81 cents per kilometre for the first 5,000 km and 75 cents after that in Yukon, the Northwest Territories and Nunavut, 4 cents more than in the provinces. For kilometres driven in 2026 it is 77 and 71 cents.",
      },
      {
        type: "faq",
        q: "Can I claim the CRA per-kilometre rate on my T2125?",
        a: "No. The rate sets the limit on tax-free allowances that employers pay employees. On Form T2125 you claim the business share of your actual vehicle costs through Chart A and line 9281, plus capital cost allowance on line 9936.",
      },
      {
        type: "faq",
        q: "Is the 36-cent rate the same thing as the mileage rate?",
        a: "No. The 36 cents per kilometre for 2027 (34 cents for 2026) is the operating expense benefit rate, used to value an employee's taxable benefit when the employer pays the running costs of a car it provides. The allowance rate is what an employer can pay per business kilometre for an employee's own car.",
      },
      {
        type: "faq",
        q: "Is a flat monthly car allowance from my employer taxable?",
        a: "Generally yes. The CRA says a flat-rate allowance that is not based on the number of kilometres driven is taxable and must be included in income, and it cannot be averaged at year end to make it a per-kilometre allowance.",
      },
      {
        type: "faq",
        q: "What do I need to record in my logbook?",
        a: "For each business trip: the date, destination, purpose and kilometres driven. Also record the odometer reading at the start and end of your fiscal period. One full-year logbook sets a base year, and after that a three-month sample can be enough if it stays within 10% of the base year.",
      },
      {
        type: "sources",
        links: [
          SRC.finance2027,
          SRC.finance2026,
          SRC.allowances,
          SRC.line22900,
          SRC.t4002Expenses,
          SRC.vehicleExpenses,
          SRC.calculating,
          SRC.records,
        ],
        checked: CHECKED,
      },
    ],
  },
];
