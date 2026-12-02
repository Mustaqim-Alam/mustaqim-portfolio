// All the text on the site lives in this one file.
// Edit here, save, and the page updates. Nothing else needs to change.

// ─── EDIT THESE FIRST ─────────────────────────────────────────────
export const links = {
  // TODO: the address the site is published at (your Vercel URL or own
  // domain). Used for the link preview image, search engines and the sitemap.
  site: "https://mustaqim-alam.vercel.app",
  email: "mustaqimalam85@gmail.com",
  github: "https://github.com/Mustaqim-Alam",
  linkedin: "https://www.linkedin.com/in/md-mustaqim-alam",
  // Your CV lives in /public/resume.pdf. Replace that file to update it.
  resume: "/resume.pdf",
  // The name the CV is saved under when someone downloads it.
  resumeFileName: "Md_Mustaqim_Alam_Resume.pdf",
  // Set showPhone to true if you want recruiters to call you directly.
  // A phone number on a public site can attract spam calls.
  phone: "+91 96310 26788",
  showPhone: false,
};
// ──────────────────────────────────────────────────────────────────

export const profile = {
  name: "Md Mustaqim Alam",
  // The hero heading: first and last name small, middle name large.
  nameParts: { first: "Md", middle: "Mustaqim", last: "Alam" },
  // Put your photo in /public with this file name. Until the file exists,
  // the hero shows your initials instead. A portrait (4:5) crop works best.
  // The original full-size photo is kept in /assets/profile-original.webp.
  photo: "/profile.webp",
  role: "Full Stack Developer",
  location: "Chandigarh, India",
  status: "Open to full-time roles and freelance work",
  relocation: "Open to relocate anywhere in India or abroad",
  // The short version, under "Anywhere" in the hero facts strip.
  relocationShort: "Open to relocate, India or abroad",
  // The profile summary in the hero.
  intro:
    "From the button you click to the query that answers it, I build every layer of the web. Right now I am powering a university ERP and shipping client websites with Next.js, Node.js and PostgreSQL.",
  // Three quick facts under the summary. Each one comes from your CV.
  highlights: [
    { value: "2.5+ yrs", label: "experience" },
    { value: "1,000+", label: "monthly users" },
    { value: "40%", label: "faster APIs" },
  ],
};

// What you are open to. Shown in the Contact section.
export const availability = [
  "Full-time full stack roles",
  "Freelance and contract projects",
  "Relocation anywhere in India or abroad",
];

// The little terminal in the hero types these out, one line at a time.
// Keep each line short (about 32 characters) so it fits the window.
export const stack = [
  { layer: "ui", tools: "React, Next.js, Redux, Tailwind" },
  { layer: "api", tools: "Node.js, Express, JWT, RBAC" },
  { layer: "db", tools: "MongoDB, PostgreSQL" },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  start: string;
  end: string;
  current?: boolean;
  points: string[];
};

// Dates must match your offer and relieving letters.
export const experience: Job[] = [
  {
    role: "Full Stack Developer",
    company: "I3 Integrated Company Pvt Ltd",
    place: "Chandigarh",
    start: "Mar 2026",
    end: "Present",
    current: true,
    points: [
      "Develop a university ERP system that brings academic and administrative workflows into one platform, with a Next.js frontend and a Node.js, Express and PostgreSQL backend.",
      "Build and deliver multiple client websites with Next.js, from responsive page layouts to backend integration.",
      "Design REST APIs in Node.js and Express, and model relational data in PostgreSQL with well-structured schemas and efficient queries.",
      "Troubleshoot and resolve application issues to keep systems stable and fast.",
      "Work with cross-functional teams to plan and ship features, and take part in code reviews to maintain code quality.",
    ],
  },
  {
    role: "Full Stack Developer (MERN)",
    company: "Jetquin Technologies",
    place: "Patna",
    start: "May 2025",
    end: "Dec 2025",
    points: [
      "Built internal MERN web applications supporting daily operations for 50+ team members across departments.",
      "Designed REST APIs in Node.js and Express with JWT authentication and role-based access control for 5+ user roles.",
      "Cut API response times by up to 40% by optimising MongoDB queries with indexes and aggregation pipelines.",
      "Owned backend architecture decisions for 2.5+ internal tools, keeping them scalable and maintainable.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Zidio Development",
    place: "Remote",
    start: "Mar 2024",
    end: "Apr 2025",
    points: [
      "Built responsive React applications used by 1,000+ monthly users for education.",
      "Created reusable components and custom hooks for a consistent UI, cutting duplicate code by 30% across projects.",
      "Reduced the initial bundle size by 35% with lazy loading, code splitting and image optimisation.",
      "Integrated third-party APIs including the Razorpay payment gateway for in-app payments.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "TheInterns",
    place: "Remote",
    start: "Dec 2022",
    end: "Feb 2024",
    points: [
      "Built interfaces with React and Tailwind CSS for education platforms serving students and mentors.",
      "Refactored legacy class components into functional components with hooks, making onboarding faster for the team.",
      "Worked with backend developers to integrate REST APIs and test endpoints in Postman.",
      "Managed code with Git and GitHub using structured branching and code review.",
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  period: string;
  summary: string;
  // Two or three short points: what it does or what was hard.
  points: string[];
  tech: string[];
  // A screenshot in /public/project, e.g. "/project/careermaker.webp"
  // (16:10 works best). Leave "" to show a placeholder card instead.
  image: string;
  // Leave "" to hide a link
  code: string;
  demo: string;
  // Shown instead of links, e.g. for client work you cannot share.
  note?: string;
  // The drawn placeholder shown while image is "".
  sketch?: "dashboard" | "cv" | "shop";
  // Featured projects span the full width at the top.
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "University ERP",
    kind: "Current work at I3 Integrated",
    period: "Mar 2026 – Present",
    summary:
      "A web-based ERP that brings a university's academic and administrative work into one system.",
    points: [
      "Next.js frontend with a Node.js and Express API.",
      "Relational data modelled in PostgreSQL.",
    ],
    tech: ["Next.js", "Node.js", "Express.js", "PostgreSQL"],
    image: "",
    code: "",
    demo: "",
    note: "Client project: code and screens are private.",
    featured: true,
  },
  {
    name: "CareerMaker",
    sketch: "cv",
    kind: "CV builder",
    period: "Jan 2025 – Mar 2025",
    summary: "Resume builder with a live preview and PDF export.",
    points: [
      "JWT sign-in, so users can save and manage several versions of their CV.",
      "Nested resume data (education, experience, projects) modelled in MongoDB.",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    image: "",
    code: "https://github.com/Mustaqim-Alam/CV-Bilder-MERN-Project",
    // https://careermaker-demo.vercel.app returned 404 on 2 Dec 2026.
    // Put it back here once the demo is deployed again.
    demo: "",
  },
  {
    name: "ShoppingKart",
    sketch: "shop",
    kind: "E-commerce platform",
    period: "Aug 2024 – Nov 2024",
    summary: "Online store with a product catalogue, cart, login and an admin dashboard.",
    points: [
      "Firebase authentication and a cart with real-time updates.",
      "Search, filters and sorting across 100+ products with React Table.",
    ],
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Firebase", "React Table", "Tailwind CSS"],
    image: "/project/shopping.webp",
    code: "https://github.com/Mustaqim-Alam/ShoppingKart_Ecom_Project",
    demo: "https://ecommerce-frontend-mocha-three.vercel.app/",
  },
];

// What you offer freelance clients. Shown in the Services section.
export const services = [
  {
    title: "Websites",
    icon: "web",
    text: "Fast, responsive business and portfolio sites built with Next.js, ready for search engines.",
  },
  {
    title: "Web applications",
    icon: "app",
    text: "Dashboards, portals and internal tools with login, user roles and admin panels.",
  },
  {
    title: "Backend and APIs",
    icon: "api",
    text: "REST APIs and databases with Node.js, Express, PostgreSQL or MongoDB.",
  },
] as const;

// Each name gets its logo from src/components/SkillIcon.tsx. A name that
// has no logo there shows a small generic icon, so you can add anything.
// "detail" is an optional line shown under the logos.
export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap"],
    detail: "Responsive layouts that work on phones and desktops.",
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "JWT"],
    detail: "REST API design, MVC architecture, authentication and role-based access.",
  },
  {
    group: "Databases",
    items: ["MongoDB", "PostgreSQL"],
    detail: "Schema design, aggregation pipelines and indexing.",
  },
  { group: "Tools", items: ["Git", "GitHub", "GitLab", "Postman", "VS Code"] },
];

// Shown under skills. Update it as you finish each topic.
export const learning = {
  items: ["Docker", "Linux", "AWS"],
  note: "Practising hands-on to make these skills stronger.",
};

// score: the result as a percentage, used for the bar on the card.
export const education = [
  {
    short: "MCA",
    level: "Postgraduate",
    degree: "Master of Computer Applications",
    school: "Chandigarh University",
    period: "2024 – 2026",
    result: "8.2",
    scale: "/ 10 CGPA",
    score: 82,
    place: "Chandigarh, India",
  },
  {
    short: "BCA",
    level: "Undergraduate",
    degree: "Bachelor of Computer Applications",
    school: "Maulana Mazharul Haque Arabic & Persian University",
    period: "2020 – 2023",
    result: "75%",
    scale: "aggregate",
    score: 75,
    place: "Patna, India",
  },
];
