import Image from "next/image";
import Link from "next/link";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiBookOpen,
  FiCode,
  FiCoffee,
  FiMusic,
} from "react-icons/fi";
import FadeInSection from "./components/FadeInSection";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import BlogCard from "./components/BlogCard";
import SocialLinks from "./components/SocialLinks";
import TechMarquee from "./components/TechMarquee";
import {
  ArrowDoodle,
  Camera,
  Cassette,
  Flower,
  Leaf,
  Postmark,
  Smiley,
  Soda,
  Sparkle,
} from "./components/Doodles";
import { projects } from "./data/projects";
import { latestBlog } from "./data/site";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__doodles" aria-hidden="true">
          <Camera className="doodle doodle--camera" />
          <Soda className="doodle doodle--soda" />
          <Flower className="doodle doodle--flower" />
          <Leaf className="doodle doodle--leaf" />
          <Sparkle className="doodle doodle--sparkle" />
          <Cassette className="doodle doodle--cassette" />
        </div>

        <div className="hero__postcard postcard-frame">
          <div className="postcard-inner">
            <div className="hero__left">
              <p className="eyebrow">a postcard from india</p>

              <h1 id="hero-title" className="hero__title">
                Hey, I&apos;m <em>Tanushree</em>
                <span className="hero__aka">aka sero</span>
              </h1>

              <p className="hero__role">
                CS undergrad · builder · curious human
              </p>

              <p className="hero__copy">
                I&apos;m 19 and I like making things for the web. Lately I&apos;ve
                been poking at backend systems, automation, and the occasional
                hackathon. This is my little scrapbook of what I&apos;ve built so
                far.
              </p>

              <div className="hero__actions">
                <a href="#work" className="btn btn--ink">
                  see my work <FiArrowDown />
                </a>
                <a
                  href="mailto:tanushreer021@gmail.com"
                  className="btn btn--ghost"
                >
                  say hello <FiArrowUpRight />
                </a>
              </div>

              <SocialLinks className="hero__socials" />
            </div>

            <div className="hero__right">
              <div className="hero__stamp-wrap">
                <div className="postage-stamp">
                  <div className="postage-stamp__image">
                    <Image
                      src="/cat.gif"
                      alt="A tiny cat sticker"
                      width={140}
                      height={140}
                      unoptimized
                    />
                  </div>
                  <div className="postage-stamp__text">
                    <span>tanushree</span>
                    <span>india · 2026</span>
                  </div>
                </div>
                <Postmark className="hero__postmark" id="hero-postmark" />
              </div>

              <div className="hero__address">
                <p className="hand">delivered to</p>
                <p className="hero__address-name">
                  St Joseph Engineering College
                </p>
                <p>Mangaluru, India</p>
                <p className="hero__address-note">
                  currently: B.E. CS &amp; Business Systems
                </p>
              </div>

              <div className="hero__stickers">
                <span className="sticker sticker--yellow">open to work</span>
                <span className="sticker sticker--green">cgpa 9.70</span>
                <span className="sticker sticker--blue">class of 2029</span>
              </div>

              <p className="hero__hand-note hand">
                scroll for the good stuff ↓
              </p>
            </div>
          </div>
        </div>
      </section>

      <FadeInSection className="section">
        <div className="section-grid section-grid--about">
          <div className="about-note paper-card">
            <div className="about-note__header">
              <p className="section-kicker">a little about me</p>
              <Sparkle className="about-note__sparkle" />
            </div>

            <h2 className="about-note__title">
              I like making things that feel <em>human</em>.
            </h2>

            <p>
              I&apos;m 19, and I enjoy designing and building things. I&apos;m
              mostly into web development, and lately I&apos;ve been exploring
              backend development, automation, and systems while improving my DSA
              skills along the way.
            </p>
            <p>
              When I&apos;m AFK, I&apos;m probably meeting new people, exploring
              new places, or hopping into hackathons and ideathons. Otherwise,
              you&apos;ll find me watching another movie or series, reading, or
              upcycling old clothes.
            </p>

            <p className="about-note__signature hand">— tanushree</p>
          </div>

          <div className="about-photo-wrap">
            <div className="polaroid">
              <div className="polaroid__photo">
                <Image
                  src="/cat.gif"
                  alt="A small cat, the unofficial mascot"
                  width={320}
                  height={320}
                  unoptimized
                />
              </div>
              <p className="polaroid__caption hand">the unofficial mascot</p>
            </div>

            <div className="about-list paper-card">
              <p className="section-kicker">currently</p>
              <ul>
                <li>
                  <FiCode aria-hidden="true" />
                  <span>building small things for the web</span>
                </li>
                <li>
                  <FiBookOpen aria-hidden="true" />
                  <span>learning backend &amp; systems</span>
                </li>
                <li>
                  <FiCoffee aria-hidden="true" />
                  <span>saying yes to hackathons</span>
                </li>
                <li>
                  <FiMusic aria-hidden="true" />
                  <span>listening to something on repeat</span>
                </li>
              </ul>
            </div>

            <Leaf className="about-leaf" />
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="section">
        <div className="edu-card paper-card">
          <div className="edu-card__badge" aria-hidden="true">
            SJ
          </div>

          <div className="edu-card__main">
            <p className="section-kicker">where i&apos;m learning</p>
            <h2>St Joseph Engineering College</h2>
            <p>B.E. in Computer Science &amp; Business Systems</p>
          </div>

          <div className="edu-card__meta">
            <span className="sticker sticker--red">2025 — 2029</span>
            <span className="sticker sticker--yellow">cgpa 9.70</span>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="section">
        <div className="toolbox-header">
          <div>
            <p className="section-kicker">the toolbox</p>
            <h2 className="toolbox-title">
              Things I build with <span className="hand">(so far)</span>
            </h2>
          </div>
          <ArrowDoodle className="toolbox-arrow" />
        </div>
        <TechMarquee />
      </FadeInSection>

      <FadeInSection className="section" id="work">
        <div className="work-heading">
          <SectionHeading kicker="things I've made">
            Selected work
          </SectionHeading>
          <p className="work-heading__note hand">a few favorites from the pile ↓</p>
        </div>

        <div className="work-featured">
          <ProjectCard project={projects[0]} index={0} featured />
        </div>

        <div className="work-grid">
          {projects.slice(1).map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index + 1}
            />
          ))}
        </div>

        <div className="work-more">
          <Link href="/experiments" className="btn btn--ghost">
            more experiments <FiArrowUpRight />
          </Link>
        </div>
      </FadeInSection>

      <FadeInSection className="section">
        <div className="section-grid section-grid--blog">
          <BlogCard blog={latestBlog} featured />

          <div className="blog-side paper-card">
            <p className="section-kicker">from the desk</p>
            <p className="hand blog-side__title">I write sometimes.</p>
            <p>
              Mostly about tech, money, and the strange little lessons life
              throws at you.
            </p>
            <Link href="/blogs" className="sticker-link">
              read all notes <FiArrowUpRight />
            </Link>
            <Flower className="blog-side__flower" />
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="section">
        <div className="find-me paper-card">
          <div>
            <p className="section-kicker">off the clock</p>
            <h2 className="find-me__title">
              Let&apos;s be <em>internet friends</em>.
            </h2>
            <p className="find-me__copy">
              I&apos;m most active on X and Instagram. Come say hi, send a meme,
              or tell me about the cool thing you&apos;re building.
            </p>
          </div>

          <SocialLinks showLabels className="find-me__links" />
          <Smiley className="find-me__smiley" />
        </div>
      </FadeInSection>
    </main>
  );
}
