import type { Metadata } from "next";
import FocusPage, { type FocusContent } from "@/components/FocusPage";

const title = "Estate Planning in Newport Beach, CA";
const description =
  "Estate planning in Newport Beach, CA: beneficiary reviews, trust and will preparation, legacy and estate tax strategies, coordinated with your attorney.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/estate-planning" },
  openGraph: { title, description, url: "/estate-planning", type: "website" },
};

const content: FocusContent = {
  path: "/estate-planning",
  crumbLabel: "Estate Planning",
  serviceName: "Estate and Legacy Planning Support",
  eyebrow: "Wealth Planning and Estate Planning",
  title: "Estate and legacy planning in Newport Beach.",
  description:
    "Get organized, protect the people you love and walk into your attorney's office knowing exactly what you need.",
  introHeading: "Decide in advance, in writing, what happens next.",
  intro:
    "Estate planning decides what happens to everything you own, and everyone who depends on you, if you cannot decide. Without a plan, California law decides, often through a public probate process. We help you organize your estate plan and connect it to your taxes, insurance and investments.",
  groups: [
    {
      heading: "Estate readiness review",
      intro: "Know what you have, what is missing and what is out of date.",
      items: [
        "Inventory of accounts, property, policies and debts",
        "Beneficiary audit across every account and policy",
        "Review of how assets are titled",
        "Family organization: where everything is and who to call",
      ],
    },
    {
      heading: "Will and trust preparation",
      intro: "Arrive prepared so your attorney can draft with clarity.",
      items: [
        "Questions on revocable living trusts and wills",
        "Powers of attorney and health care directives",
        "Guardianship wishes for minor children",
        "Trustee and executor selection",
      ],
    },
    {
      heading: "Estate tax and legacy strategies",
      intro: "Plan how wealth transfers, and what it costs to transfer it.",
      items: [
        "Lifetime gifting and transfer timing",
        "Life insurance for estate liquidity",
        "Irrevocable trust strategies reviewed with your attorney",
        "Charitable legacy planning",
      ],
    },
    {
      heading: "Business and family continuity",
      intro: "Keep what you built from being sold or split under pressure.",
      items: [
        "Business succession and buy-sell coordination",
        "Planning for real estate shared among heirs",
        "Inherited retirement account rules explained simply",
        "Preparing the next generation to manage wealth",
      ],
    },
  ],
  audienceHeading: "Who our estate planning support is built for.",
  audiences: [
    {
      heading: "Parents of young children",
      text: "Naming guardians and protecting income come first.",
    },
    {
      heading: "Business owners",
      text: "Your company needs a plan for who runs it, who owns it and how your family is paid.",
    },
    {
      heading: "Property owners and high-net-worth families",
      text: "Real estate and larger estates raise questions about probate, taxes and liquidity.",
    },
    {
      heading: "Families expecting an inheritance",
      text: "Prepare for the rules and the conversations before the moment arrives.",
    },
  ],
  coordinationHeading: "How we work with your estate attorney",
  coordination:
    "Essential Trust Financial does not draft legal documents or give legal or tax advice. We organize your information, identify gaps and coordinate with your estate attorney and CPA, who prepare documents and confirm the legal and tax treatment.",
  faqHeading: "Estate planning FAQ",
  faqs: [
    {
      q: "Do I need an estate plan if I am not wealthy?",
      a: "Most adults benefit from one. An estate plan names who makes decisions if you cannot, who receives your assets and who cares for minor children. Beneficiary forms, powers of attorney and a health care directive matter at every income level.",
    },
    {
      q: "What is the difference between a will and a living trust?",
      a: "A will states your wishes and generally goes through probate. A revocable living trust holds assets during your life and can pass them to heirs outside probate when it is properly funded. An estate attorney can advise which fits your family and property.",
    },
    {
      q: "Do beneficiary designations override my will?",
      a: "Generally, yes. Retirement accounts and life insurance usually pass to the named beneficiary regardless of what your will says. That is why reviewing every designation after a marriage, divorce, birth or death is one of the most important estate planning steps.",
    },
    {
      q: "Does California have an estate tax?",
      a: "California does not currently have a state estate tax. Federal estate tax can apply to larger estates, and the exemption amount is set by law and can change. Your estate attorney and CPA can confirm how current rules apply to you.",
    },
    {
      q: "How often should I update my estate plan?",
      a: "Review it every few years and after major life events such as marriage, divorce, a new child, a death in the family, a home purchase, a business sale or a move to another state. Laws also change, which can affect older documents.",
    },
    {
      q: "Do you write wills or trusts?",
      a: "No. Legal documents should be drafted by a licensed attorney. We help you prepare, review beneficiaries and insurance, organize your financial picture and coordinate with your attorney so the documents match your overall plan.",
    },
  ],
  reading: [
    { href: "/blog/sample/millennials-and-the-great-wealth-transfer-a-planning-guide", label: "The Great Wealth Transfer" },
    { href: "/blog/sample/real-estate-and-your-financial-plan-a-guide-for-investors-and-families", label: "Real Estate and Family" },
    { href: "/blog/sample/term-vs-permanent-life-insurance-cash-value-and-real-examples", label: "Term vs Permanent Insurance" },
    { href: "/tax-planning", label: "Tax Planning" },
  ],
  disclaimer:
    "For general education only. This is not legal, tax or investment advice. Consult your estate attorney and tax advisor about your specific situation.",
};

export default function EstatePlanningPage() {
  return <FocusPage content={content} />;
}
