import type { Metadata } from "next";
import FocusPage, { type FocusContent } from "@/components/FocusPage";

const title = "Tax Planning Strategies in Newport Beach, CA";
const description =
  "Tax planning strategies in Newport Beach and Orange County: year-round tax mitigation for high earners and business owners, coordinated with your CPA.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tax-planning" },
  openGraph: { title, description, url: "/tax-planning", type: "website" },
};

const content: FocusContent = {
  path: "/tax-planning",
  crumbLabel: "Tax Planning",
  serviceName: "Tax Planning Strategies and Tax Mitigation",
  eyebrow: "Wealth Planning and Tax Planning",
  title: "Tax planning strategies in Newport Beach and Orange County.",
  description:
    "Year-round tax planning and tax mitigation inside your wealth plan, for high earners, business owners and families.",
  introHeading: "Tax planning that happens before April, not after.",
  intro:
    "Tax preparation records what already happened. Tax planning decides what happens next: which accounts you fund, when you convert, how you time a sale, how you give and how you draw income. We build tax mitigation strategies around your whole financial plan, working alongside your CPA.",
  groups: [
    {
      heading: "Tax planning strategies for income and retirement",
      intro: "Decide where each dollar goes, and where each retirement dollar comes from.",
      items: [
        "Account funding order across taxable, tax-deferred and tax-exempt buckets",
        "Roth conversion and backdoor Roth evaluation",
        "Health Savings Account strategy",
        "Retirement withdrawal sequencing and bracket management",
      ],
    },
    {
      heading: "Investment tax mitigation",
      intro: "What you keep matters as much as what you earn.",
      items: [
        "Asset location: which investments sit in which accounts",
        "Tax-loss harvesting review before year end",
        "Capital gains timing for stock, property and business sales",
        "1031 exchange coordination for real estate investors",
      ],
    },
    {
      heading: "Tax planning for business owners",
      intro: "Your business and your household share one tax picture.",
      items: [
        "Retirement plan design: SEP, Solo 401(k), defined benefit options",
        "Timing of income and major expenses with your CPA",
        "Buy-sell and key person coverage coordination",
        "Exit and succession tax planning well before a sale",
      ],
    },
    {
      heading: "Giving and legacy tax strategies",
      intro: "Align generosity and inheritance with smart timing.",
      items: [
        "Charitable bunching and donor-advised funds",
        "Qualified charitable distributions from IRAs",
        "Beneficiary planning for inherited retirement accounts",
        "Life insurance for estate liquidity where it fits",
      ],
    },
  ],
  audienceHeading: "Who our Newport Beach tax planning is built for.",
  audiences: [
    {
      heading: "High-income professionals",
      text: "You have maxed out the obvious accounts and want a clear strategy for what comes next.",
    },
    {
      heading: "Business owners",
      text: "Your income varies, your decisions are large and you want to plan them before the year closes.",
    },
    {
      heading: "Real estate investors",
      text: "Depreciation, passive loss rules and sale timing all shape what you owe.",
    },
    {
      heading: "Pre-retirees and retirees",
      text: "The order you draw from your accounts can change your lifetime tax bill.",
    },
  ],
  coordinationHeading: "How we work with your CPA",
  coordination:
    "Essential Trust Financial does not prepare tax returns or give tax or legal advice. We identify planning opportunities, connect them to your full financial plan and coordinate with your CPA, who confirms the tax treatment and files.",
  faqHeading: "Tax planning FAQ",
  faqs: [
    {
      q: "Where can I find tax planning help in Newport Beach?",
      a: "Essential Trust Financial offers tax planning strategies from its Newport Beach office on Dove Street, serving Orange County and beyond. We build tax planning into your wealth plan and coordinate with your CPA. Schedule a complimentary planning review to start.",
    },
    {
      q: "What is the difference between tax planning and tax preparation?",
      a: "Tax preparation reports what already happened during the year. Tax planning looks ahead and shapes decisions before they are final, such as which accounts to fund, when to convert to a Roth, how to time a sale and how to give. Planning works best when done year-round.",
    },
    {
      q: "What are common tax mitigation strategies for high earners?",
      a: "Common strategies include maximizing retirement plans, evaluating backdoor Roth contributions, using a Health Savings Account, placing investments in the right account types, harvesting tax losses and bunching charitable gifts. Which ones fit depends on your income, accounts and timeline.",
    },
    {
      q: "When should I start year-end tax planning?",
      a: "Earlier than most people do. Many moves must be completed by December 31, and some need weeks of paperwork. Reviewing your situation in late summer or early fall leaves time to act, and a mid-year check helps if your income changes significantly.",
    },
    {
      q: "Do you replace my CPA?",
      a: "No. Your CPA prepares your returns and advises on tax treatment. We build the financial strategy around your goals and coordinate with your CPA so both sides work from the same plan. If you do not have a CPA, we can talk about what to look for.",
    },
    {
      q: "Do you work with business owners on tax planning?",
      a: "Yes. We help business owners connect company and household decisions, including retirement plan design, income and expense timing, coverage for partners and key people, and exit planning. Your CPA and attorney confirm the tax and legal details.",
    },
    {
      q: "Can tax planning guarantee lower taxes?",
      a: "No. Results depend on your circumstances and on tax laws, which can change. Good planning helps you understand your options, avoid preventable mistakes and make decisions with the tax effect in view before the deadline passes.",
    },
  ],
  reading: [
    { href: "/blog/sample/five-tax-moves-high-earners-overlook-every-year", label: "5 Year-End Tax Moves" },
    { href: "/blog/sample/ira-contribution-limits-for-2026-explained", label: "2026 IRA Limits" },
    { href: "/blog/sample/real-estate-and-your-financial-plan-a-guide-for-investors-and-families", label: "Real Estate Taxes" },
    { href: "/estate-planning", label: "Estate Planning" },
  ],
  disclaimer:
    "For general education only. This is not tax, legal or investment advice, and no tax result is guaranteed. Consult your tax advisor and attorney about your specific situation.",
};

export default function TaxPlanningPage() {
  return <FocusPage content={content} />;
}
