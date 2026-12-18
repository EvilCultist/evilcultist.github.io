import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/data/site";
import { asset } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Keshav Singh about graphics, rendering, research, or collaboration.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="page contact-page">
      <PageIntro
        eyebrow="04 / Contact"
        title="Let's talk rendering."
        intro="Open to graphics and rendering work, research collaborations, and questions about anything on the site. Email is the fastest route."
      />

      <div className="wrap contact-lead">
        <a className="contact-email" href={`mailto:${site.email}`}>
          <span>{site.email}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <div className="contact-lead-actions">
          <CopyEmail email={site.email} />
          <a className="button" href={asset(site.resume)} download>
            Resume <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="wrap contact-grid">
        <section className="contact-form-wrap" aria-labelledby="contact-form-title">
          <div className="section-heading section-heading--compact">
            <p className="eyebrow">Message</p>
            <h2 id="contact-form-title">Write it here first.</h2>
            <p>
              The form builds a prefilled email in your own mail app. Nothing is
              submitted to this site.
            </p>
          </div>
          <ContactForm />
        </section>

        <aside className="contact-details">
          <div className="fact">
            <span className="eyebrow">Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="fact">
            <span className="eyebrow">Location</span>
            <p>{site.location}</p>
          </div>
          <div className="fact">
            <span className="eyebrow">Availability</span>
            <p>{site.availability}.</p>
          </div>
          <div className="fact">
            <span className="eyebrow">Elsewhere</span>
            <div className="aside-links">
              <a href={site.links.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
