/**
 * ─────────────────────────────────────────────────────────────
 *  SHUBHAM SHIDDH — PORTFOLIO CONTENT
 *  Edit this file to update the site. Search for "TODO" for the
 *  details that still need real values.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Shubham Shiddh",
  firstName: "Shubham",
  lastName: "Shiddh",
  mark: "SS",
  role: "AI & Data Science Student",
  location: "Jaipur, Rajasthan, India",
  city: "Jaipur",
  email: "shubhamshiddh@gmail.com",

  // TODO: replace with the real domain after deploying.
  url: "https://shubham-shiddh.onrender.com",

  // TODO: replace with exact repository URLs when they are ready.
  github: "https://github.com/shubham641-max",
  linkedin: "https://www.linkedin.com/in/shubham-siddha-b7ab9a376",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shubham-siddha-b7ab9a376" },
    { label: "GitHub", href: "https://github.com/shubham641-max" },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home", number: "00" },
  { label: "About", href: "#about", number: "01" },
  { label: "Work", href: "#work", number: "02" },
  { label: "Archive", href: "#archive", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

export const hero = {
  eyebrow: "PORTFOLIO / 2026",
  lines: ["SHUBHAM", "SHIDDH"],
  role: "AI & DATA SCIENCE · JAIPUR, IN",
  serif: "making data feel human.",
  lede: "Second-year B.Tech CSE (AI & Data Science) student at JECRC University, Jaipur.",
  primaryCta: "View selected work",
  secondaryCta: "Say hello",
  portraitNote: "SELF / 2026",
  frames: [
    {
      src: "/images/shubham-main.jpg",
      webp: "/images/shubham-main.webp",
      alt: "Portrait of Shubham Shiddh, frame one.",
      width: 1000,
      height: 1250,
      caption: "FRAME 01",
      position: "50% 30%",
    },
    {
      src: "/images/shubham-alt.jpg",
      webp: "/images/shubham-alt.webp",
      alt: "Personal photograph of Shubham Shiddh, frame two.",
      width: 720,
      height: 960,
      caption: "FRAME 02",
      position: "50% 42%",
    },
    {
      src: "/images/shubham-square.jpg",
      webp: "/images/shubham-square.webp",
      alt: "Personal photograph of Shubham Shiddh, frame three.",
      width: 720,
      height: 720,
      caption: "FRAME 03",
      position: "50% 45%",
    },
  ],
};

export const about = {
  label: "01 / ABOUT",
  title: "A student of data,",
  titleAccent: "with an eye for the visual.",
  paragraphs: [
    "I'm Shubham, a second-year B.Tech CSE (AI & Data Science) student at JECRC University in Jaipur. My work sits somewhere between analysis and interface: cleaning a dataset, finding the pattern, then making that pattern legible.",
    "Right now I'm exploring machine learning, data visualisation and the small design decisions that make technical work easier to understand.",
  ],
  facts: [
    { label: "Based in", value: "Jaipur, Rajasthan" },
    { label: "Studying", value: "B.Tech CSE (AI & DS)" },
    { label: "University", value: "JECRC University" },
    { label: "Currently", value: "Second year" },
    { label: "Focus", value: "Data · ML · visual systems" },
  ],
  skills: [
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Matplotlib",
    "Excel",
    "Git",
    "GitHub",
  ],
  note: "This portfolio is a work in progress — like most good experiments.",
};

export const projects = [
  {
    id: "sentiment-analysis",
    index: "01",
    title: "Sentiment Analysis",
    role: "Data & ML",
    // TODO: replace [YEAR] with the year you built the project.
    year: "[YEAR]",
    description:
      "A Python pipeline that cleans and vectorises text, then classifies reviews as positive, negative or neutral. Built to make messy language easier to read.",
    tags: ["Python", "Pandas", "Scikit-learn"],
    href: "https://github.com/shubham641-max",
    art: "sentiment",
    accent: "#d8ff3e",
  },
  {
    id: "sales-prediction",
    index: "02",
    title: "Sales Prediction",
    role: "ML / Visualisation",
    // TODO: replace [YEAR] with the year you built the project.
    year: "[YEAR]",
    description:
      "A regression study that learns from historical sales data and estimates future numbers. The interesting part: seeing how feature choices change the forecast.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    href: "https://github.com/shubham641-max",
    art: "sales",
    accent: "#ff5a3c",
  },
  {
    id: "data-dashboard",
    index: "03",
    title: "Data Dashboard",
    role: "Data / Interface",
    // TODO: replace [YEAR] with the year you built the project.
    year: "[YEAR]",
    description:
      "A visual layer for datasets — charts, summary tables and a layout that makes comparison feel immediate instead of clinical.",
    tags: ["Python", "Pandas", "Matplotlib", "Excel"],
    href: "https://github.com/shubham641-max",
    art: "dashboard",
    accent: "#5b6cff",
  },
  {
    id: "neural-network-visualization",
    index: "04",
    title: "Neural Network Visualization",
    role: "ML / Visualisation",
    // TODO: replace [YEAR] with the year you built the project.
    year: "[YEAR]",
    description:
      "A small tool for inspecting neural-network structure and training curves. It turns the invisible maths of a model into something you can look at.",
    tags: ["Python", "NumPy", "Matplotlib"],
    href: "https://github.com/shubham641-max",
    art: "neural",
    accent: "#f2eee3",
  },
];

export const work = {
  label: "02 / SELECTED WORK",
  title: ["EXPERIMENTS", "WITH DATA"],
  intro:
    "Four student experiments in text, numbers and neural networks — built with Python and a bias for making things legible.",
  moreLabel: "More experiments on GitHub",
  moreHref: "https://github.com/shubham641-max",
};

export const archive = {
  label: "03 / VISUAL ARCHIVE",
  title: ["VISUAL", "FIELD NOTES"],
  // TODO: replace the Unsplash stock frames with your own behind-the-scenes photos.
  note: "Personal frames plus temporary Unsplash stock — swap the stock for your own photos, events and works-in-progress.",
  images: [
    {
      src: "/images/shubham-square.jpg",
      webp: "/images/shubham-square.webp",
      alt: "Personal photograph of Shubham Shiddh.",
      caption: "SELF / 001",
      width: 720,
      height: 720,
    },
    {
      src: "/images/setup.jpg",
      webp: "/images/setup.webp",
      alt: "Placeholder photo of a dark desk setup with warm red lighting.",
      caption: "SETUP / 002",
      width: 1400,
      height: 933,
    },
    {
      src: "/images/crowd.jpg",
      webp: "/images/crowd.webp",
      alt: "Placeholder photo of a crowd under stage lights.",
      caption: "CROWD / 003",
      width: 1400,
      height: 1037,
    },
    {
      src: "/images/arena.jpg",
      webp: "/images/arena.webp",
      alt: "Placeholder photo of a large esports arena.",
      caption: "ARENA / 004",
      width: 1400,
      height: 934,
    },
    {
      src: "/images/gamer.jpg",
      webp: "/images/gamer.webp",
      alt: "Placeholder photo of a gamer wearing headphones.",
      caption: "PLAYER / 005",
      width: 1400,
      height: 937,
    },
  ],
};

export const contact = {
  label: "04 / CONTACT",
  title: ["LET'S", "TALK."],
  copy: "Have a project, a question, or just want to say hello? My inbox is open.",
  email: "shubhamshiddh@gmail.com",
  closing: "Made in Jaipur. Built with React, Vite and Framer Motion.",
};

export const footer = {
  note: "No tracking. No cookies. Just a portfolio.",
};
