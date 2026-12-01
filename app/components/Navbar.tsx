"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "home" },
  { href: "/experiments", label: "projects" },
  { href: "/blogs", label: "blogs" },
  { href: "/contact", label: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <Link href="/" className="site-logo" aria-label="Tanushree — home">
          <span className="site-logo__stamp">
            <Image
              src="/cat.gif"
              alt=""
              width={36}
              height={36}
              className="site-logo__cat"
              unoptimized
              priority
            />
          </span>
          <span className="site-logo__name">
            tanushree<span className="site-logo__dot">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="site-nav__links-wrap">
          <ul className="site-nav__links">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`nav-sticker ${isActive ? "nav-sticker--active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
