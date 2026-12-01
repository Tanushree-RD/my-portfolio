export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  status?: string;
  techStack: string[];
  image?: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  github: string;
  live?: string;
  documentation?: string;
  downloadApk?: string;
};

export const projects: Project[] = [
  {
    title: "LEAPFROG-R + HYDRA",
    subtitle: "Crash-safe key-value database & torture framework",
    description:
      "LEAPFROG-R is a crash-safe, single-file key-value database written entirely in Go. HYDRA is a deterministic torture-testing framework that repeatedly kills the database with kill -9 to verify durability, crash recovery, and atomic batch commits. Built by Team Pineapple during a 24-hour systems programming hackathon where we finished Runner-up.",
    status: "Featured",
    techStack: [
      "Go",
      "Systems Programming",
      "Concurrency",
      "File I/O",
      "Write-Ahead Logging",
      "Crash Recovery",
      "CRC32C",
      "CRC64",
      "CLI",
    ],
    image: "/projects/leapfrog.jpg",
    imagePosition: "top left",
    imageFit: "cover",
    github: "https://github.com/chethan-9817/pineapple",
    documentation: "https://github.com/chethan-9817/pineapple#readme",
  },
  {
    title: "Lunara",
    description:
      "A privacy-first cycle intelligence platform that combines Flow, Mood, and Body tracking to generate adaptive insights based on personal health patterns. Enables users to log daily cycle data and receive AI-assisted forecasting through secure authentication and encrypted Firestore storage.",
    techStack: ["Next.js", "Firebase Auth", "Firestore", "TailwindCSS", "OpenAI API"],
    image: "/projects/lunara.png",
    imagePosition: "top center",
    imageFit: "cover",
    github: "https://github.com/Tanushree-RD/lunara",
    live: "https://lunara-teal.vercel.app/",
  },
  {
    title: "ASCII Art Generator",
    description:
      "Converts images and webcam feed into ASCII art using Python. Supports adjustable width, density, and real-time webcam ASCII output in the terminal.",
    techStack: ["Python", "OpenCV", "Pillow", "NumPy"],
    image: "/projects/ascii.png",
    imagePosition: "center",
    imageFit: "cover",
    github: "https://github.com/Tanushree-RD/ascii_art",
  },
  {
    title: "iBallBooster",
    description:
      "Android application to wirelessly control speaker output using ESP32 via Bluetooth Serial Communication (SPP). Enables real-time volume and bass control by transmitting commands from mobile UI to microcontroller over Bluetooth.",
    techStack: ["Kotlin", "Android SDK", "Bluetooth SPP", "ESP32"],
    image: "/projects/iballbooster.png",
    imagePosition: "center",
    imageFit: "contain",
    github: "https://github.com/Tanushree-RD/iballbooster",
    downloadApk: "https://github.com/Tanushree-RD/iballbooster/releases/latest",
  },
  {
    title: "Particle Playground",
    description:
      "An interactive particle animation playground where colorful particles burst and connect based on mouse movement.",
    techStack: ["HTML", "CSS", "JavaScript", "Canvas API"],
    image: "/projects/particle.png",
    imagePosition: "center",
    imageFit: "cover",
    github: "https://github.com/Tanushree-RD/particle-playground",
    live: "https://tanushree-rd.github.io/particle-playground/",
  },
];
