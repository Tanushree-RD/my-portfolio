import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import PageHeader from "../components/PageHeader";
import SocialLinks from "../components/SocialLinks";
import { Flower, Smiley } from "../components/Doodles";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — I'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="page-shell inner-page">
      <PageHeader
        kicker="say hello"
        title="Contact"
        description="Have a project, a question, or just want to compare playlists? My inbox is open."
        stampLabel="open inbox"
        stampNote="replies eventually"
      />

      <div className="contact-grid">
        <section className="contact-card paper-card">
          <p className="section-kicker">the best way to reach me</p>
          <a
            href="mailto:tanushreer021@gmail.com"
            className="contact-email"
          >
            tanushreer021@gmail.com <FiArrowUpRight aria-hidden="true" />
          </a>
          <p className="contact-card__copy">
            I usually reply within a day or two. If it&apos;s urgent, put
            &quot;hello&quot; in the subject and I&apos;ll see it faster.
          </p>

          <div className="contact-actions">
            <a href="mailto:tanushreer021@gmail.com" className="btn btn--red">
              write me a note <FiMail />
            </a>
            <a
              href="https://github.com/Tanushree-RD"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              github <FiArrowUpRight />
            </a>
          </div>

          <Flower className="contact-flower" />
        </section>

        <aside className="contact-side">
          <div className="contact-side__card paper-card">
            <p className="section-kicker">elsewhere</p>
            <SocialLinks showLabels />
          </div>

          <div className="contact-side__note paper-card">
            <Smiley className="contact-side__smiley" />
            <p className="hand">
              P.S. I&apos;m always down to talk about design, code, or where to
              find the best coffee.
            </p>
          </div>
        </aside>
      </div>

      <div className="page-back">
        <Link href="/" className="btn btn--ghost">
          ← back to the picnic
        </Link>
      </div>
    </main>
  );
}
