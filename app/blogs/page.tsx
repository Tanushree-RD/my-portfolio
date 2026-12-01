import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import BlogCard from "../components/BlogCard";
import { blogs } from "../data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Personal reflections, musings, and thoughts on life — published on Medium.",
};

export default function BlogsPage() {
  return (
    <main className="page-shell inner-page">
      <PageHeader
        kicker="field notes"
        title="Blog"
        description="Personal reflections and musings — published on Medium. Mostly about tech, money, and the strange little lessons life throws at you."
        stampLabel="medium"
        stampNote="read the notes"
      />

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <BlogCard
            key={blog.title}
            blog={blog}
            featured={index === 0}
          />
        ))}
      </div>

      <div className="page-back">
        <Link href="/" className="btn btn--ghost">
          ← back to the picnic
        </Link>
      </div>
    </main>
  );
}
