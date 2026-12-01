/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { projects } from "@/app/data/projects";
import { blogs } from "@/app/data/site";
import SocialLinks from "../SocialLinks";
import SectionHeading from "../SectionHeading";
import { Flower, Leaf, Postmark, Sparkle } from "../Doodles";
import { SCENES, type PicnicScene } from "./config";

type SceneChrome = {
  goToScene: (index: number) => void;
  openProject: (index: number) => void;
};

type SceneProps = SceneChrome;

const sceneStyle = (scene: PicnicScene) =>
  ({ left: scene.sx, top: scene.sy } as CSSProperties);

type PropProps = {
  name: string;
  x: number;
  y: number;
  size: number;
  rotate?: number;
  delay?: number;
  duration?: number;
  className?: string;
};

function Prop({
  name,
  x,
  y,
  size,
  rotate = 0,
  delay = 0,
  duration = 7.5,
  className = "",
}: PropProps) {
  return (
    <img
      src={`/picnic/props/${name}.png`}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`pw-prop ${className}`}
      style={
        {
          left: x,
          top: y,
          width: size,
          "--r": `${rotate}deg`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        } as CSSProperties
      }
    />
  );
}

function Tape({
  color = "yellow",
  className = "",
}: {
  color?: "yellow" | "pink" | "green" | "blue";
  className?: string;
}) {
  return (
    <span
      className={`pw-tape pw-tape--${color} ${className}`}
      aria-hidden="true"
    />
  );
}

function MascotPolaroid({
  className = "",
  caption = "the unofficial mascot",
}: {
  className?: string;
  caption?: string;
}) {
  return (
    <figure className={`pw-polaroid ${className}`}>
      <Tape className="pw-polaroid__tape" color="pink" />
      <div className="pw-polaroid__photo">
        <Image
          src="/cat.gif"
          alt="A small orange cat, the unofficial mascot of this portfolio"
          width={320}
          height={320}
          unoptimized
        />
      </div>
      <figcaption className="pw-polaroid__caption hand">{caption}</figcaption>
    </figure>
  );
}

const techColors = ["red", "paper", "green", "yellow", "blue", "pink"] as const;

function TechStickers() {
  const techStack = [
    "c",
    "c++",
    "html",
    "css",
    "javascript",
    "react",
    "nextjs",
    "node",
    "tailwind",
    "firebase",
    "python",
    "git",
    "github",
  ];

  return (
    <div className="pw-tools__field" aria-label="Tech stack">
      {techStack.map((tech, index) => {
        const color = techColors[index % techColors.length];
        const rotation = [-3, 2.5, -1.5, 3.5, -2.5, 1.5, -3.5, 2, -1, 3, -2, 1.5, -3][
          index % 13
        ];

        return (
          <span
            key={tech}
            className={`pw-tech pw-tech--${color}`}
            style={{ "--r": `${rotation}deg` } as CSSProperties}
          >
            {tech}
          </span>
        );
      })}
    </div>
  );
}

function ProjectStamp({
  index,
  featured = false,
  openProject,
}: {
  index: number;
  featured?: boolean;
  openProject: (index: number) => void;
}) {
  const project = projects[index];

  return (
    <div
      className={`pw-stamp-wrap ${featured ? "pw-stamp-wrap--lg" : "pw-stamp-wrap--sm"}`}
    >
      <button
        type="button"
        className="pw-stamp"
        onClick={() => openProject(index)}
        aria-label={`Open the project letter for ${project.title}`}
      >
        <span className="pw-stamp__inner">
          <span className="pw-stamp__photo">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes={
                  featured
                    ? "(max-width: 900px) 80vw, 400px"
                    : "(max-width: 900px) 42vw, 240px"
                }
                style={{
                  objectPosition: project.imagePosition ?? "center",
                  objectFit: project.imageFit ?? "cover",
                }}
              />
            ) : null}
          </span>
          <span className="pw-stamp__meta">
            <span className="pw-stamp__name">{project.title}</span>
            <span className="pw-stamp__number">
              {featured ? "★" : `0${index + 1}`}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

export function HeroScene({ goToScene }: SceneProps) {
  const scene = SCENES[0];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--hero"
      style={sceneStyle(scene)}
      aria-label="A picnic invitation from Tanushree"
    >
      <Prop name="instant-camera" x={-88} y={424} size={154} rotate={-9} delay={-1.2} />
      <Prop name="butterfly" x={930} y={-40} size={78} rotate={10} delay={-0.8} />
      <Prop name="headphones" x={1112} y={255} size={94} rotate={8} delay={-1.7} className="pw-prop--behind" />
      <Prop name="coffee" x={150} y={650} size={90} rotate={5} delay={-2.8} />
      <Prop name="sparkles" x={812} y={-12} size={50} delay={-1.1} />

      <div className="pw-hero">
        <article className="pw-paper pw-hero__card">
          <span className="pw-airmail pw-hero__airmail" aria-hidden="true" />
          <Tape className="pw-hero__tape" color="yellow" />
          <p className="pw-kicker">a picnic invitation · mangaluru, india</p>

          <h1 className="pw-hero__title">
            Hey, I&apos;m
            <br />
            <em>Tanushree</em>
            <span className="pw-hero__aka">aka sero</span>
          </h1>

          <p className="pw-hero__role">CS undergrad · builder · curious human</p>

          <p className="pw-hero__copy">
            Welcome to my little patch of gingham. I build things for the web,
            break things at hackathons, and write about everything in between.
            Kick your shoes off and stay a while.
          </p>

          <div className="pw-hero__actions">
            <button
              type="button"
              className="pw-btn pw-btn--ink"
              onClick={() => goToScene(1)}
            >
              wander the blanket <span aria-hidden="true">↓</span>
            </button>
            <a href="mailto:tanushreer021@gmail.com" className="pw-btn">
              say hello <FiMail aria-hidden="true" />
            </a>
          </div>

          <div className="pw-hero__stickers" aria-label="Quick facts">
            <span className="pw-sticker pw-sticker--green">open to work</span>
            <span className="pw-sticker pw-sticker--yellow">cgpa 9.70</span>
            <span className="pw-sticker pw-sticker--blue">class of 2029</span>
          </div>

          <SocialLinks className="pw-hero__socials" />
        </article>

        <div className="pw-hero__side">
          <MascotPolaroid className="pw-hero__polaroid" />
          <div className="pw-admit" aria-hidden="true">
            <span>admit one</span>
            <span className="pw-admit__line" />
            <span>scroll</span>
          </div>
          <p className="pw-hand pw-hero__side-note">
            photos of me coming soon. the cat volunteered.
          </p>
        </div>
      </div>
    </section>
  );
}

export function AboutScene({ goToScene }: SceneProps) {
  const scene = SCENES[1];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--about"
      style={sceneStyle(scene)}
      aria-label="A little about Tanushree"
    >
      <Prop name="open-book" x={-66} y={556} size={126} rotate={-8} delay={-1.4} />
      <Prop name="pen" x={66} y={652} size={78} rotate={-22} delay={-2.2} />
      <Prop name="blossom" x={1012} y={-32} size={84} rotate={10} delay={-1.8} className="pw-prop--behind" />
      <Prop name="cat" x={624} y={-52} size={88} rotate={-4} delay={-2.6} />
      <Prop name="coffee" x={1012} y={624} size={90} rotate={-6} delay={-3.2} />
      <Prop name="sparkles" x={732} y={664} size={44} delay={-0.6} />
      <img
        src="/picnic/sakura-branch-cutout.png"
        alt=""
        aria-hidden="true"
        className="pw-branch"
        draggable={false}
      />

      <div className="pw-about">
        <article className="pw-paper pw-journal">
          <Tape className="pw-journal__tape" color="green" />
          <p className="pw-kicker">a little about me</p>
          <h2 className="pw-journal__title">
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
          <p className="pw-hand pw-journal__sign">— tanushree</p>
          <div className="pw-journal__doodle" aria-hidden="true">
            <Sparkle />
          </div>
        </article>

        <div className="pw-about__side">
          <MascotPolaroid className="pw-about__polaroid" />
          <aside className="pw-currently">
            <p className="pw-currently__title">currently</p>
            <ul>
              <li>building small things for the web</li>
              <li>learning backend &amp; systems</li>
              <li>saying yes to hackathons</li>
              <li>listening to something on repeat</li>
            </ul>
            <p className="pw-hand pw-currently__note">and always up for chai.</p>
          </aside>
          <button
            type="button"
            className="pw-next-tab"
            onClick={() => goToScene(2)}
          >
            keep wandering <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function SchoolScene() {
  const scene = SCENES[2];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--school"
      style={sceneStyle(scene)}
      aria-label="Where Tanushree is learning"
    >
      <Prop name="graduation-cap" x={16} y={32} size={116} rotate={-9} delay={-1.3} />
      <Prop name="sunflower" x={852} y={248} size={112} rotate={12} delay={-2.5} />
      <Prop name="books" x={760} y={556} size={132} rotate={-5} delay={-1.9} />
      <Prop name="coffee" x={-34} y={542} size={92} rotate={4} delay={-2.8} />
      <Prop name="pencil" x={884} y={56} size={88} rotate={20} delay={-3.4} className="pw-prop--behind" />
      <Prop name="ruler" x={34} y={620} size={112} rotate={-12} delay={-1.1} />

      <div className="pw-school">
        <div className="pw-school__envelope" aria-hidden="true">
          <span className="pw-school__envelope-flap" />
        </div>

        <article className="pw-paper pw-school__letter">
          <span className="pw-airmail pw-school__airmail" aria-hidden="true" />
          <Tape className="pw-school__tape" color="blue" />
          <div className="pw-school__head">
            <p className="pw-kicker">where i&apos;m learning</p>
            <span className="pw-school__seal" aria-hidden="true">
              SJ
            </span>
          </div>

          <h2 className="pw-school__title">
            St Joseph Engineering College
          </h2>
          <p className="pw-school__degree">
            B.E. in Computer Science &amp; Business Systems
          </p>
          <p className="pw-school__body">
            Four years of learning how computers work, how businesses work, and
            how to survive a 9 a.m. class after a hackathon.
          </p>

          <div className="pw-school__facts">
            <div>
              <span>based in</span>
              <strong>Mangaluru, India</strong>
            </div>
            <div>
              <span>batch</span>
              <strong>2025 — 2029</strong>
            </div>
            <div>
              <span>cgpa</span>
              <strong>9.70 / 10</strong>
            </div>
          </div>

          <div className="pw-school__footer">
            <span className="pw-sticker pw-sticker--red">approved</span>
            <span className="pw-sticker pw-sticker--yellow">semester 3</span>
            <p className="pw-hand">still figuring it out, academically speaking.</p>
          </div>

          <div className="pw-school__stamp" aria-hidden="true">
            <Postmark className="pw-school__postmark" id="school-postmark" />
          </div>
        </article>
      </div>
    </section>
  );
}

export function ToolsScene() {
  const scene = SCENES[3];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--tools"
      style={sceneStyle(scene)}
      aria-label="The toolbox"
    >
      <Prop name="laptop" x={-70} y={528} size={154} rotate={-6} delay={-1.5} />
      <Prop name="headphones" x={972} y={66} size={94} rotate={11} delay={-2.3} className="pw-prop--behind" />
      <Prop name="iced-coffee" x={994} y={556} size={88} rotate={-7} delay={-1.9} />
      <Prop name="plant" x={-44} y={76} size={104} rotate={5} delay={-2.9} className="pw-prop--behind" />
      <Prop name="pencil" x={864} y={652} size={90} rotate={-15} delay={-3.2} />
      <Prop name="sparkles" x={504} y={-58} size={50} delay={-0.9} />

      <div className="pw-tools">
        <article className="pw-paper pw-tools__sheet">
          <Tape className="pw-tools__tape" color="green" />
          <div className="pw-tools__head">
            <div>
              <p className="pw-kicker">the toolbox</p>
              <h2 className="pw-tools__title">
                Things I build with <span className="hand">(so far)</span>
              </h2>
            </div>
            <p className="pw-hand pw-tools__note">a sticker for every rabbit hole.</p>
          </div>

          <TechStickers />

          <div className="pw-tools__footer">
            <span>peel one off and ask me about it</span>
            <span className="pw-hand">the list keeps growing ✿</span>
          </div>

          <span className="pw-tools__holes" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}

export function WorkScene({ openProject }: SceneProps) {
  const scene = SCENES[4];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--work"
      style={sceneStyle(scene)}
      aria-label="Selected work"
    >
      <Prop name="scissors" x={-56} y={132} size={104} rotate={-32} delay={-1.4} />
      <Prop name="pen" x={1024} y={54} size={92} rotate={24} delay={-2.1} className="pw-prop--behind" />
      <Prop name="film" x={-78} y={322} size={102} rotate={-10} delay={-2.7} />
      <Prop name="coffee" x={-36} y={626} size={90} rotate={9} delay={-3.3} />
      <Prop name="lady-beetle" x={714} y={744} size={52} rotate={4} delay={-1.7} />
      <Prop name="sparkles" x={-16} y={36} size={48} delay={-0.7} />

      <Postmark className="pw-work__postmark" id="work-postmark" />

      <div className="pw-work">
        <article className="pw-paper pw-stamp-sheet">
          <Tape className="pw-stamp-sheet__tape" color="pink" />
          <div className="pw-stamp-sheet__head">
            <SectionHeading kicker="five little postmarks">Selected work</SectionHeading>
            <div className="pw-stamp-sheet__aside">
              <p className="pw-hand">click a stamp — it opens a letter</p>
              <Link href="/experiments" className="pw-text-link">
                more experiments <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="pw-stamps">
            <ProjectStamp index={0} featured openProject={openProject} />
            <div className="pw-stamps__grid">
              {projects.slice(1).map((project, index) => (
                <ProjectStamp
                  key={project.title}
                  index={index + 1}
                  openProject={openProject}
                />
              ))}
            </div>
          </div>

          <div className="pw-stamp-sheet__footer">
            <span>every project has a story, a bug, and at least one 2 a.m. commit.</span>
            <span className="pw-hand">stamped with love, india ♥</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export function NotesScene() {
  const scene = SCENES[5];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--notes"
      style={sceneStyle(scene)}
      aria-label="Field notes and blog posts"
    >
      <Prop name="pen" x={910} y={-6} size={86} rotate={30} delay={-1.6} />
      <Prop name="coffee" x={-26} y={604} size={92} rotate={-4} delay={-2.4} />
      <Prop name="butterfly" x={498} y={-86} size={72} rotate={12} delay={-0.9} />
      <Prop name="love-letter" x={932} y={620} size={92} rotate={14} delay={-2.8} />
      <Prop name="mushroom" x={780} y={704} size={64} rotate={-3} delay={-3.4} />
      <Prop name="sparkles" x={30} y={-46} size={44} delay={-1.2} />

      <div className="pw-notes">
        <div className="pw-notes__head">
          <SectionHeading kicker="from the desk">Field notes</SectionHeading>
          <div className="pw-notes__aside">
            <p className="pw-hand">three excuses to read instead of code.</p>
            <Link href="/blogs" className="pw-text-link">
              read all notes <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pw-notes__stack">
          {blogs.map((blog, index) => (
            <a
              key={blog.title}
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`pw-paper pw-note pw-note--${index + 1}`}
            >
              <Tape
                className="pw-note__tape"
                color={index === 0 ? "yellow" : index === 1 ? "pink" : "green"}
              />
              <div className="pw-note__meta">
                <span>{blog.category}</span>
                <span>
                  {blog.date ? `${blog.date} · ` : ""}
                  {blog.readTime}
                </span>
              </div>
              <h3>{blog.title}</h3>
              <p className="pw-note__description">{blog.description}</p>
              <span className="pw-note__read">
                read on medium <FiArrowUpRight aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactScene({ goToScene }: SceneProps) {
  const scene = SCENES[6];

  return (
    <section
      id={scene.id}
      className="pw-scene pw-scene--contact"
      style={sceneStyle(scene)}
      aria-label="Contact Tanushree"
    >
      <Prop name="basket" x={-74} y={510} size={146} rotate={-6} delay={-1.4} />
      <Prop name="watermelon" x={-6} y={634} size={74} rotate={8} delay={-2.2} />
      <Prop name="cheese" x={104} y={684} size={66} rotate={-6} delay={-2.7} />
      <Prop name="baguette" x={-36} y={438} size={94} rotate={12} delay={-3.1} />
      <Prop name="cherries" x={940} y={622} size={68} rotate={2} delay={-1.8} />
      <Prop name="gift" x={944} y={70} size={92} rotate={9} delay={-2.5} className="pw-prop--behind" />
      <Prop name="clinking-glasses" x={52} y={34} size={92} rotate={-6} delay={-3.4} />
      <Prop name="cat" x={904} y={310} size={88} rotate={-2} delay={-1.1} />
      <Prop name="sunflower" x={16} y={186} size={84} rotate={-10} delay={-2.9} />

      <div className="pw-contact">
        <div className="pw-contact__envelope" aria-hidden="true">
          <span className="pw-contact__envelope-flap" />
        </div>

        <article className="pw-paper pw-final-letter">
          <span className="pw-airmail pw-final-letter__airmail" aria-hidden="true" />
          <Tape className="pw-final-letter__tape" color="pink" />
          <div className="pw-final-letter__head">
            <p className="pw-kicker">the last slice of cake</p>
            <Postmark className="pw-final-letter__postmark" id="contact-postmark" />
          </div>

          <h2 className="pw-final-letter__title">
            Let&apos;s be <em>internet friends</em>.
          </h2>
          <p className="pw-final-letter__copy">
            I&apos;m most active on X and Instagram. Come say hi, send a meme, or
            tell me about the cool thing you&apos;re building. My inbox is always
            open.
          </p>

          <div className="pw-final-letter__actions">
            <a href="mailto:tanushreer021@gmail.com" className="pw-btn pw-btn--red">
              tanushreer021@gmail.com <FiMail aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Tanushree-RD"
              target="_blank"
              rel="noopener noreferrer"
              className="pw-btn"
            >
              github <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <SocialLinks showLabels className="pw-final-letter__socials" />

          <p className="pw-hand pw-final-letter__ps">
            P.S. thanks for scrolling all the way down. the cat says hi too.
          </p>

          <div className="pw-final-letter__footer">
            <span>© 2026 Tanushree RD · made with Next.js &amp; too much coffee</span>
            <span>
              3D props:{" "}
              <a
                href="https://github.com/microsoft/fluentui-emoji"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Fluent Emoji
              </a>{" "}
              (MIT)
            </span>
          </div>

          <button
            type="button"
            className="pw-back-top"
            onClick={() => goToScene(0)}
          >
            <span aria-hidden="true">↑</span> back to the first page
          </button>
        </article>
      </div>
    </section>
  );
}

export function BlanketDecor() {
  return (
    <div className="pw-decor" aria-hidden="true">
      <svg
        className="pw-thread"
        viewBox="0 0 3200 7600"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M 1150 1120 C 1180 1310 1720 1390 1990 1560 C 2260 1730 2370 2070 2280 2300 C 2180 2550 1610 2480 1230 2650 C 900 2800 690 3080 860 3330 C 1030 3580 1740 3440 2060 3680 C 2380 3920 2140 4270 1690 4470 C 1240 4670 900 4740 1080 5040 C 1260 5340 1930 5390 2080 5640 C 2230 5890 2050 6160 1700 6380 C 1350 6600 1060 6560 1110 6820"
          stroke="rgba(255, 247, 226, 0.5)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 18"
        />
      </svg>

      <span className="pw-patch pw-patch--yellow" style={{ left: 452, top: 1402 }} />
      <span className="pw-patch pw-patch--green" style={{ left: 2720, top: 2340 }} />
      <span className="pw-patch pw-patch--pink" style={{ left: 386, top: 3392 }} />
      <span className="pw-patch pw-patch--blue" style={{ left: 2708, top: 4560 }} />
      <span className="pw-patch pw-patch--yellow" style={{ left: 512, top: 5580 }} />
      <span className="pw-patch pw-patch--green" style={{ left: 2740, top: 6542 }} />

      <Flower className="pw-blanket-doodle pw-blanket-doodle--1" />
      <Leaf className="pw-blanket-doodle pw-blanket-doodle--2" />
      <Sparkle className="pw-blanket-doodle pw-blanket-doodle--3" />
      <Flower className="pw-blanket-doodle pw-blanket-doodle--4" />
      <Leaf className="pw-blanket-doodle pw-blanket-doodle--5" />

      <span className="pw-blanket-note pw-blanket-note--1">mind the ants ✿</span>
      <span className="pw-blanket-note pw-blanket-note--2">this way to the good stuff →</span>
      <span className="pw-blanket-note pw-blanket-note--3">stamped with love, india</span>

      <Prop name="butterfly" x={296} y={6074} size={64} rotate={14} delay={-1.1} />
      <Prop name="shell" x={2826} y={1466} size={58} rotate={-12} delay={-2.2} />
      <Prop name="blossom" x={282} y={2300} size={62} rotate={9} delay={-3.1} />
      <Prop name="lady-beetle" x={2924} y={3402} size={46} rotate={0} delay={-1.8} />
      <Prop name="mushroom" x={352} y={4540} size={60} rotate={-4} delay={-2.6} />
      <Prop name="star" x={2870} y={5630} size={48} rotate={12} delay={-0.8} />
    </div>
  );
}
