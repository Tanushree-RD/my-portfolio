"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {!isHome ? <div className="site-bg" aria-hidden="true" /> : null}
      <div className="site-content" id="top">
        {!isHome ? <Navbar /> : null}
        {children}
        {!isHome ? <Footer /> : null}
      </div>
    </>
  );
}
