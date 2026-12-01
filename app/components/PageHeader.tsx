import type { ReactNode } from "react";
import { Postmark, Sparkle } from "./Doodles";

type PageHeaderProps = {
  kicker: string;
  title: string;
  description: string;
  stampLabel?: string;
  stampNote?: string;
  children?: ReactNode;
};

export default function PageHeader({
  kicker,
  title,
  description,
  stampLabel = "tanushree",
  stampNote = "portfolio · 2026",
  children,
}: PageHeaderProps) {
  const postmarkId = `postmark-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <header className="page-header postcard-frame">
      <div className="page-header__inner">
        <div className="page-header__copy">
          <p className="section-kicker">{kicker}</p>
          <h1 className="page-title">{title}</h1>
          <p className="page-lede">{description}</p>
          {children}
        </div>

        <div className="page-header__stamp-wrap" aria-hidden="true">
          <div className="page-header__stamp">
            <Sparkle className="page-header__sparkle" />
            <span>{stampLabel}</span>
            <small>{stampNote}</small>
          </div>
          <Postmark className="page-header__postmark" id={postmarkId} />
        </div>
      </div>
    </header>
  );
}
