import type { BlogPost } from "@/app/data/site";

type BlogCardProps = {
  blog: BlogPost;
  featured?: boolean;
};

export default function BlogCard({ blog, featured = false }: BlogCardProps) {
  return (
    <article className={`blog-card ${featured ? "blog-card--featured" : ""}`}>
      <a
        className="blog-card__inner"
        href={blog.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="blog-card__stamp" aria-hidden="true">
          <span>read</span>
          <span>on</span>
          <span>medium</span>
        </span>

        <div className="blog-card__top">
          <span>{blog.category}</span>
          <span>
            {blog.date ? `${blog.date} · ` : ""}
            {blog.readTime}
          </span>
        </div>

        {featured ? (
          <span className="blog-card__badge">latest note</span>
        ) : null}

        <h3 className="blog-card__title">{blog.title}</h3>
        <p className="blog-card__description">{blog.description}</p>

        <div className="blog-card__footer">
          <span>read on medium</span>
          <span className="blog-card__arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </a>
    </article>
  );
}
