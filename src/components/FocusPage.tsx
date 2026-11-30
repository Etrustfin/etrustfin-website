import Link from "next/link";
import PageHero from "@/components/PageHero";
import FinalCta from "@/components/FinalCta";
import AccordionItem from "@/components/AccordionItem";
import { SCHEDULE_URL, SITE_NAME, SITE_URL } from "@/lib/constants";

export type FocusContent = {
  path: string;
  crumbLabel: string;
  serviceName: string;
  eyebrow: string;
  title: string;
  description: string;
  introHeading: string;
  intro: string;
  groups: { heading: string; intro: string; items: string[] }[];
  audienceHeading: string;
  audiences: { heading: string; text: string }[];
  coordinationHeading: string;
  coordination: string;
  faqHeading: string;
  faqs: { q: string; a: string }[];
  reading: { href: string; label: string }[];
  disclaimer: string;
};

/** Shared layout for the focus-area pages (tax planning, estate planning). */
export default function FocusPage({ content }: { content: FocusContent }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: content.serviceName,
        url: `${SITE_URL}${content.path}`,
        provider: { "@type": "FinancialService", name: SITE_NAME, url: SITE_URL },
        areaServed: ["Newport Beach, CA", "Orange County, CA"],
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        crumbLabel={content.crumbLabel}
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <h2>{content.introHeading}</h2>
            <p>{content.intro}</p>
          </div>
          <div className="serve-grid">
            {content.groups.map((group) => (
              <div className="serve" key={group.heading}>
                <h3>{group.heading}</h3>
                <p className="intro">{group.intro}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 44 }}>
            <a className="btn btn-dark" href={SCHEDULE_URL} target="_blank" rel="noopener">
              Complimentary Planning Review
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--mist)" }}>
        <div className="wrap">
          <div className="section-head center">
            <h2>{content.audienceHeading}</h2>
          </div>
          <div className="teaser-grid">
            {content.audiences.map((audience) => (
              <div className="teaser" key={audience.heading}>
                <h3>{audience.heading}</h3>
                <p>{audience.text}</p>
              </div>
            ))}
          </div>
          <div className="note-box" style={{ marginTop: 36 }}>
            <h4>{content.coordinationHeading}</h4>
            <p>{content.coordination}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Common Questions</p>
            <h2>{content.faqHeading}</h2>
          </div>
          <div className="con-grid">
            {content.faqs.map((faq) => (
              <AccordionItem variant="con" title={faq.q} key={faq.q}>
                <p>{faq.a}</p>
              </AccordionItem>
            ))}
          </div>
          <div className="section-head center" style={{ margin: "64px auto 24px" }}>
            <p className="eyebrow">Keep Reading</p>
          </div>
          <div className="jump-links" style={{ justifyContent: "center" }}>
            {content.reading.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <p className="con-note" style={{ marginLeft: "auto", marginRight: "auto" }}>
            {content.disclaimer}
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
