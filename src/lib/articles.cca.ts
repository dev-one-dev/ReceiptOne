/**
 * Capital cost allowance for the self-employed (CA only): one guide in the Tax
 * Deductions category, added 2026-12-19. Appended to ARTICLES in
 * src/lib/articles.ts. Every rate, ceiling and rule below was read on the
 * canada.ca pages in its sources block on December 19, 2026. Guide T4002 is
 * the 2025 edition (the newest published), so the 2026 vehicle ceiling comes
 * from the Department of Finance's January 2026 release, and the faster 2026
 * write-offs are reported as canada.ca reports them: proposed, not enacted.
 * The worked example is hypothetical and labelled that way.
 */
import type { Article } from "@/lib/articles";

const CRA = "https://www.canada.ca/en/revenue-agency";
const T4002 = `${CRA}/services/forms-publications/publications/t4002`;
const CCA = `${CRA}/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/claiming-capital-cost-allowance`;
const FIN = "https://www.canada.ca/en/department-finance/news";

const SRC = {
  t4002Cca: { label: "T4002, Chapter 4 – Capital cost allowance", href: `${T4002}/t4002-6.html` },
  t4002Rates: {
    label: "T4002 – Capital cost allowance (CCA) rates",
    href: `${T4002}/t4002-10.html`,
  },
  classes: {
    label: "Classes of depreciable property",
    href: `${CCA}/classes-depreciable-property.html`,
  },
  aii: {
    label: "Accelerated investment incentive",
    href: `${CCA}/accelerated-investment-incentive.html`,
  },
  autoLimits2027: {
    label: "Finance: 2027 automobile limits",
    href: `${FIN}/2026/12/government-announces-the-2027-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html`,
  },
  autoLimits: {
    label:
      "Government Announces the 2026 Automobile Deduction Limits and Expense Benefit Rates for Businesses",
    href: `${FIN}/2026/01/government-announces-the-2026-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html`,
  },
  megaDeduction: {
    label: "Backgrounder: Productivity Mega Deduction (Department of Finance Canada)",
    href: `${FIN}/2026/09/government-of-canada-introduces-new-productivity-mega-deduction-to-boost-canadas-advantage-as-the-most-competitive-g7-country-for-new-business-inve.html`,
  },
};

const CHECKED =
  "All read on canada.ca on December 19, 2026 (2027 limits: December 23, 2026). Guide T4002 is the 2025 edition, the newest published; check the 2026 edition when it comes out. This is general information, not tax advice.";

const article = (slug: string) => `/articles/${slug}`;

export const CCA_ARTICLES: Article[] = [
  {
    slug: "capital-cost-allowance-self-employed-canada",
    title: "Capital Cost Allowance When Self-Employed in Canada (2026)",
    displayTitle: "Capital Cost Allowance When Self-Employed in Canada",
    excerpt:
      "Capital cost allowance for the self-employed in Canada: CCA classes and rates for laptops, phones and vehicles, the half-year rule, and T2125 line 9936.",
    category: "Tax Deductions",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-23",
    image: {
      path: "/articles/capital-cost-allowance-self-employed-canada.webp",
      width: 1280,
      height: 720,
      alt: "Hammer, pliers, screwdrivers and a cordless drill on a wooden table, tools claimed through capital cost allowance",
    },
    tags: [
      "capital cost allowance",
      "CCA",
      "Class 50",
      "Class 8",
      "Class 10.1",
      "half-year rule",
      "line 9936",
      "T2125",
      "self-employed",
    ],
    relatedSlugs: [
      "t2125-form-guide-canada",
      "self-employed-tax-deductions-canada",
      "mileage-deduction-canada-freelancers",
    ],
    quickAnswer:
      "Capital cost allowance for self-employed people in Canada is how you deduct equipment that lasts more than a year, such as a laptop, phone, vehicle or tools. Instead of expensing the full cost, you claim a set percentage each year based on the item's CCA class, on Form T2125, line 9936. Only the business-use share counts.",
    receiptOneHelps: {
      items: [
        "Photograph the receipt, or forward the e-mailed receipt to your own ReceiptOne address, when you buy a laptop, phone, tools or a vehicle, so the cost and date are on file when you fill in Area B.",
        "Your T2125 report groups your expenses by T2125 line for you or your accountant.",
        "If you are registered for GST/HST, the GST/HST returns worksheet fills in your input tax credits from your receipts; you enter your sales and the tax you collected. It does not file anything with the CRA.",
      ],
      link: { label: "See how ReceiptOne works.", href: "/ca" },
    },
    body: [
      {
        type: "p",
        text: "A new laptop, a phone, a vehicle or a set of tools is often the biggest cost a freelancer has in a year, and it is also one of the few you cannot simply deduct. Capital cost allowance (CCA) is the CRA's system for spreading the cost of equipment like this over the years you use it.",
      },
      {
        type: "p",
        text: "This guide covers the capital cost allowance rules for the self-employed in Canada: classes and rates, the half-year rule, faster write-offs for 2026 purchases, business use, where CCA goes on Form T2125, and selling. Every rate and rule comes from canada.ca, listed at the end.",
      },
      {
        type: "h2",
        text: "Can I Deduct a Laptop in One Year If I'm Self-Employed?",
      },
      {
        type: "p",
        text: "Usually not as an expense. Guide T4002 explains that a building, furniture or equipment you buy for your business is depreciable property, and that since these properties may wear out or become obsolete over time, you deduct their cost over a period of several years. That deduction is capital cost allowance. A laptop, a phone, a vehicle and tools costing $500 or more all fall under it.",
      },
      {
        type: "p",
        text: "Each item goes into a class with a set rate, and each year you can claim up to that rate on the class's remaining balance, called the undepreciated capital cost (UCC).",
        link: {
          label: "See the other costs you can deduct as a sole proprietor.",
          href: article("self-employed-tax-deductions-canada"),
        },
      },
      {
        type: "h2",
        text: "Which CCA Class Does My Equipment Go In?",
      },
      {
        type: "p",
        text: "T4002 lists the classes and rates. These are the ones a freelancer or sole proprietor is most likely to use:",
      },
      {
        type: "table",
        caption:
          "Common CCA classes for the self-employed (Guide T4002, 2025 edition; 2026 vehicle ceiling from the Department of Finance)",
        headers: ["Class", "Rate", "What goes in it"],
        rows: [
          [
            "Class 50",
            "55%",
            "Computers: general-purpose electronic data processing equipment and systems software acquired after March 18, 2007",
          ],
          [
            "Class 8",
            "20%",
            "Furniture, appliances, tools costing $500 or more, photocopiers, and electronic communications equipment such as electronic telephone equipment",
          ],
          [
            "Class 10",
            "30%",
            "Motor vehicles, and passenger vehicles that do not meet the Class 10.1 conditions",
          ],
          [
            "Class 10.1",
            "30%",
            "Passenger vehicles that cost more than the ceiling: $39,000 before tax if acquired in 2026, $38,000 if acquired in 2025",
          ],
          [
            "Class 12",
            "100%",
            "Tools, medical or dental instruments and kitchen utensils costing less than $500, and software that is not systems software",
          ],
          [
            "Class 54",
            "30%",
            "Zero-emission vehicles that would otherwise be in Class 10 or 10.1, with a capital cost limit of $61,000 plus sales taxes per passenger vehicle",
          ],
        ],
      },
      {
        type: "p",
        text: "Two details catch people out. Class 12 specifically excludes electronic communication devices and electronic data processing equipment, so a $300 phone does not get the 100% rate: it goes in Class 8, and a computer goes in Class 50 whatever it costs. And T4002 says to list each Class 10.1 vehicle separately, rather than pooling it with other vehicles.",
      },
      {
        type: "h2",
        text: "How Does the Half-Year Rule Work for CCA?",
      },
      {
        type: "p",
        text: "In the year you acquire a depreciable property, T4002 says you can usually claim CCA only on one-half of your net additions to a class. This is the half-year rule. A $1,000 addition to Class 8 is treated as $500 in the first year, so the regular first-year claim is $100 rather than $200. The full balance that remains is then available from the second year on.",
      },
      {
        type: "p",
        text: "Some property is not subject to the rule. T4002 names most of the property in Class 12, such as small tools, which are fully deductible in the year of purchase. Property that qualifies for the accelerated investment incentive, covered next, also has the half-year rule suspended.",
      },
      {
        type: "h2",
        text: "Are There Faster Write-Offs for Equipment Bought in 2026?",
      },
      {
        type: "p",
        text: "Several, but not all of them are law yet, and canada.ca is careful to say which. The accelerated investment incentive gives an enhanced first-year allowance for eligible property acquired after November 20, 2018 that becomes available for use before 2028. During its 2024 to 2027 phase-out, property that would normally be subject to the half-year rule gets two times the normal first-year deduction, and the half-year rule stays suspended.",
      },
      {
        type: "p",
        text: "For computers, the CRA says that under proposed changes, new additions of Class 50 property acquired after April 15, 2024 that become available for use before 2027 are eligible for an enhanced first-year deduction of 100%. Separately, the Department of Finance's September 2026 backgrounder on the Productivity Mega Deduction proposes permanent immediate expensing for most depreciable property acquired on or after September 15, 2026, with exclusions that include certain vehicles in Classes 10 and 10.1, and with rules that restrict individuals from using it to create or increase a loss.",
      },
      {
        type: "p",
        text: "The older immediate expensing incentive, which let eligible persons deduct up to $1.5 million a year, does not help with a 2026 purchase: T4002 says the property has to be available for use before 2025. Because the newer measures are proposals, check the 2026 edition of T4002 before you file, and keep the purchase date, since several of these rules turn on it.",
      },
      {
        type: "h2",
        text: "How Do I Claim CCA on a Vehicle?",
      },
      {
        type: "p",
        text: "A car you use for business goes in Class 10 or Class 10.1. The Department of Finance raised the Class 10.1 ceiling from $38,000 to $39,000, before tax, for vehicles (new and used) acquired on or after January 1, 2026. A passenger vehicle that costs more goes in Class 10.1, and its capital cost is capped at the ceiling plus the GST/HST or PST on that amount. The Class 54 limit for zero-emission passenger vehicles stays at $61,000 before tax for 2026 and 2027. From January 1, 2027, the Class 10.1 ceiling is $40,000.",
        link: {
          label: "See the 2027 limits.",
          href: article("cra-mileage-rate-canada"),
        },
      },
      {
        type: "p",
        text: "For Class 54, the CRA says the enhanced first-year deduction is reinstated for zero-emission vehicles acquired after 2024, at 100% for vehicles acquired and available for use on or after January 1, 2025 and before 2030; T4002 describes this as a proposed change. Whichever class applies, you claim only the business share. T4002's own example multiplies the year's CCA by business kilometres over total kilometres, so a kilometre log supports both the vehicle expenses and the CCA.",
        link: {
          label: "Read our mileage deduction guide.",
          href: article("mileage-deduction-canada-freelancers"),
        },
      },
      {
        type: "h2",
        text: "What If I Use the Equipment Personally Too?",
      },
      {
        type: "p",
        text: "Claim only the business part. T4002 describes two ways to show it. Under the regular method, for business use that stays the same from year to year, you enter the total cost in Area B, the personal part in column 4 and the business part in column 5, and carry only the business part to Area A. Under the administrative method, for business use that changes from year to year, you enter the full cost and work out the allowable business part when you claim CCA on line 9936.",
      },
      {
        type: "p",
        text: "A phone works the same way. Its monthly airtime is an expense, but the handset itself is Class 8 property, so its business share goes through CCA rather than line 9220.",
        link: {
          label: "Read our guide to deducting phone and internet costs.",
          href: article("phone-internet-deduction-self-employed-canada"),
        },
      },
      {
        type: "h2",
        text: "Where Does CCA Go on Form T2125?",
      },
      {
        type: "p",
        text: "Equipment you bought or improved in the year goes in Area B, which T4002 says to total on line 9925. Equipment you sold goes in Area D, totalled on line 9926. Those totals feed Area A, where T4002 says to calculate your current-year deduction for CCA, along with any recapture and terminal loss, including only the business part.",
      },
      {
        type: "p",
        text: "T4002 then says to add up column 21 and enter the result on line 9936, Capital cost allowance (CCA). If part of your CCA is for a home workspace, that part moves to Part 7 instead, and line 9936 carries the rest.",
        link: {
          label: "See how Area A and line 9936 fit into Form T2125.",
          href: article("t2125-form-guide-canada"),
        },
      },
      {
        type: "h2",
        text: "Do I Have to Claim CCA Every Year?",
      },
      {
        type: "p",
        text: "No. T4002 says you do not have to claim the maximum amount of CCA in any given year, and that you can claim any amount you like, from zero to the maximum allowed. Whatever you do not claim stays in the class's balance for later years. If you have no income tax to pay for the year, T4002 notes that you may not want to claim CCA at all.",
      },
      {
        type: "h2",
        text: "What Happens When I Sell or Dispose of Equipment?",
      },
      {
        type: "p",
        text: "When you sell, T4002 has you subtract from the class the lesser of your proceeds of disposition (minus related expenses) and the capital cost of the property. If the class balance goes negative, T4002 calls that a recapture of CCA, and it goes on line 8230 as income. If the class has no property left at the end of the fiscal period but there is still an amount you have not deducted, that is a terminal loss, claimed on line 9270. The rules for recapture of CCA and terminal loss do not apply to passenger vehicles in Class 10.1.",
      },
      {
        type: "h2",
        text: "How Much CCA Can I Claim on a Laptop? A Worked Example",
      },
      {
        type: "p",
        text: "Hypothetical example: a self-employed designer who is not registered for GST/HST buys a $2,000 laptop in June 2026 and starts using it right away. About 80% of its use is for clients, so the business part is $1,600. It goes in Class 50 at 55%.",
      },
      {
        type: "ul",
        items: [
          "Half-year rule alone: $1,600 × 50% × 55% = $440 in 2026",
          "Accelerated investment incentive, 2024 to 2027 phase-out: twice the normal first-year deduction, $880 in 2026, then 55% of the remaining $720 = $396 in 2027",
          "If the proposed 100% first-year deduction for Class 50 becomes law: up to $1,600 in 2026",
          "Whichever applies, the designer enters the business part in Area B and the claim on line 9936",
        ],
      },
      {
        type: "h2",
        text: "Frequently Asked Questions",
      },
      {
        type: "faq",
        q: "Can I write off a laptop in the year I buy it if I'm self-employed?",
        a: "Under the regular rules, no. A computer is Class 50 property at 55%, claimed through capital cost allowance on line 9936. The CRA describes a proposed 100% first-year deduction for Class 50 property acquired after April 15, 2024 and available for use before 2027, so check the 2026 edition of T4002 before you file.",
      },
      {
        type: "faq",
        q: "What CCA class is a cell phone?",
        a: "Class 8, at 20%. T4002 includes electronic communications equipment, such as electronic telephone equipment, in Class 8, and Class 12's under-$500 rule specifically excludes electronic communication devices.",
      },
      {
        type: "faq",
        q: "What is the half-year rule for CCA?",
        a: "In the year you acquire a depreciable property, you can usually claim CCA on only half of your net additions to a class. Most small tools in Class 12 are exempt, and property that qualifies for the accelerated investment incentive has the rule suspended.",
      },
      {
        type: "faq",
        q: "Do I have to claim capital cost allowance every year?",
        a: "No. You can claim any amount from zero to the maximum allowed for the year. The amount you do not claim stays in the class's balance and can be claimed in later years.",
      },
      {
        type: "faq",
        q: "What is the Class 10.1 limit for a vehicle bought in 2026?",
        a: "$39,000 before tax for passenger vehicles acquired in 2026, up from $38,000. From January 1, 2027, it is $40,000. The limit for zero-emission passenger vehicles in Class 54 stays at $61,000 before tax.",
      },
      {
        type: "sources",
        links: [
          SRC.t4002Cca,
          SRC.t4002Rates,
          SRC.classes,
          SRC.aii,
          SRC.autoLimits2027,
          SRC.autoLimits,
          SRC.megaDeduction,
        ],
        checked: CHECKED,
      },
    ],
  },
];
