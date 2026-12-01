export type Social = {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "mail";
};

export const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/Tanushree-RD",
    handle: "@Tanushree-RD",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tanushree-rd/",
    handle: "tanushree-rd",
    icon: "linkedin",
  },
  {
    label: "X",
    href: "https://x.com/serotoninwave",
    handle: "@serotoninwave",
    icon: "twitter",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tanushreeiei/",
    handle: "@tanushreeiei",
    icon: "instagram",
  },
  {
    label: "Email",
    href: "mailto:tanushreer021@gmail.com",
    handle: "tanushreer021@gmail.com",
    icon: "mail",
  },
];

export const techStack = [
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

export type BlogPost = {
  title: string;
  link: string;
  category: string;
  description: string;
  readTime: string;
  date?: string;
};

export const blogs: BlogPost[] = [
  {
    title: "Understanding Purchasing Power Parity Through Tech Salaries",
    link: "https://medium.com/@serotoninwave/understanding-purchasing-power-parity-through-tech-salaries-7197e4a2dd7b",
    category: "Tech • Economics",
    description:
      "Everyone loves converting Silicon Valley salaries into rupees. But does ₹1.7 crore actually make someone rich? This article explains Purchasing Power Parity through real software engineering salary examples and why exchange rates don't tell the whole story.",
    readTime: "3 min read",
  },
  {
    title: "Who Am I?",
    link: "https://medium.com/@serotoninwave/who-am-i-9d31559bd223",
    category: "Personal",
    description:
      "A personal reflection about how I went from preparing for NEET to exploring coding, design, fashion, and still figuring life out at 18.",
    date: "Feb 28, 2026",
    readTime: "2 min read",
  },
  {
    title: "No One Will Remember, So Why Take Life So Seriously?",
    link: "https://medium.com/@serotoninwave/no-one-will-remember-so-why-take-life-so-seriously-5b7dfb646b43",
    category: "Personal",
    description:
      "A short reflection on why overthinking mistakes is pointless when most things won't matter in the long run.",
    date: "Aug 24, 2025",
    readTime: "2 min read",
  },
];

export const latestBlog = blogs[0];
