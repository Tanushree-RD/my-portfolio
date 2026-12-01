import Link from "next/link";
import { FiArrowUp, FiArrowUpRight, FiMail } from "react-icons/fi";
import SocialLinks from "./SocialLinks";
import { Flower, Sparkle } from "./Doodles";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <section className="footer-contact paper-card">
          <p className="section-kicker">the last page</p>
          <h2 className="footer-contact__title">
            Let&apos;s make something <em>good</em>.
          </h2>
          <p className="footer-contact__copy">
            I&apos;m always up for a good conversation, a weird idea, or a project
            that needs building. My inbox is open.
          </p>

          <div className="footer-contact__actions">
            <a href="mailto:tanushreer021@gmail.com" className="btn btn--red">
              say hello <FiMail />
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

          <SocialLinks className="footer-contact__socials" />
          <Flower className="footer-contact__flower" />
        </section>

        <aside className="footer-postcard paper-card">
          <span className="footer-postcard__stamp" aria-hidden="true">
            <span>tanushree</span>
            <span>india · 2026</span>
          </span>
          <p className="hand footer-postcard__hand">
            P.S. thanks for scrolling all the way down.
          </p>
          <p className="footer-postcard__note">
            Made with coffee, curiosity, and a lot of <span>console.log</span>.
          </p>
          <Link href="#top" className="footer-postcard__top">
            back to the top <FiArrowUp />
          </Link>
          <Sparkle className="footer-postcard__sparkle" />
        </aside>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        tanushree
      </div>

      <div className="footer-bottom">
        <p>© 2026 Tanushree RD. All rights reserved.</p>
        <p>built with Next.js · designed like a picnic</p>
      </div>
    </footer>
  );
}
