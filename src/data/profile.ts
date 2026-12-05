/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  profile.ts — every piece of text on the site lives in this file.
 *
 *  How to edit:
 *  - Change a value, save, and the site updates (`npm run dev` to preview).
 *  - Empty strings / empty arrays HIDE the related section on the live site.
 *    Nothing is shown as "TODO" to visitors.
 *  - Search this file for "TODO" to find everything still missing.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Short handle shown next to the label, e.g. "rishikgiri" */
  handle: string;
};

export type IconName =
  | "cart" | "zap" | "plug" | "sparkles" | "code" | "layers" | "server"
  | "database" | "bot" | "target" | "eye" | "gauge" | "rocket" | "award";

export type FocusArea = {
  title: string;
  /** Icon shown on the card */
  icon: IconName;
  description: string;
  /** Short bullet points shown under the description */
  points: string[];
};

export type Principle = {
  title: string;
  icon: IconName;
  description: string;
};

export type SkillGroup = {
  /** Unique id, e.g. "commerce" */
  key: string;
  title: string;
  icon: IconName;
  items: string[];
};

export type Project = {
  /** Unique id, lowercase-with-dashes */
  slug: string;
  title: string;
  /** What problem did this project solve? */
  problem: string;
  /** What did YOU do on it? */
  role: string;
  stack: string[];
  links: {
    live?: string;
    repo?: string;
    caseStudy?: string;
  };
  /** Show on the home page */
  featured: boolean;
};

export type ExperienceItem = {
  role: string;
  company: string;
  /** e.g. "2021" or "Mar 2021" */
  start: string;
  /** e.g. "Present" */
  end: string;
  summary: string;
  highlights: string[];
};

export type Certification = {
  /** Exact certificate title as printed by Adobe */
  name: string;
  issuer: string;
  /** e.g. "2024" — leave "" to hide */
  year: string;
  /** Public verification link (e.g. Credly) — leave "" to hide */
  credentialUrl: string;
};

// ─── Site ────────────────────────────────────────────────────────────────────

export const site = {
  /** Change this if you move to a custom domain. No trailing slash. */
  url: "https://rishikgiri.github.io",
  /** Used for <html lang> and Open Graph locale */
  locale: "en_US",
};

// ─── Person ──────────────────────────────────────────────────────────────────

export const person = {
  name: "Rishikesh Giri",
  /** Shown as the `whoami` output username in the terminal */
  username: "rishikgiri",
  role: "Tech Lead",
  /** One-line focus shown in the hero */
  focus: "Adobe Commerce · EDS storefronts · App Builder · AI",
  /** Big headline in the home page hero */
  headline: "I build fast, scalable commerce platforms that teams can trust.",
  /** Short line used in meta descriptions and the OG image */
  tagline:
    "Tech Lead working on Adobe Commerce, headless storefronts with Edge Delivery Services, App Builder integrations and AI.",
  // TODO: optional — city / country, e.g. "Bengaluru, India". "" hides it.
  location: "",
  // TODO: optional — path to a photo in /public, e.g. "/avatar.jpg". "" hides it.
  avatar: "",
  // TODO: optional — path to a résumé PDF in /public, e.g. "/resume.pdf". "" hides the button.
  resume: "",
};

/**
 * About summary — one string per paragraph.
 * TODO: REVIEW — this is a draft written only from the facts you provided.
 *       Rewrite in your own words, and add specifics (years, domains, team size)
 *       only if you want them public.
 */
export const summary: string[] = [
  "I'm a Tech Lead working across the Adobe Commerce stack — from Magento 2 back-end development to headless storefronts built on Edge Delivery Services.",
  "My day-to-day covers architecture decisions, code review and hands-on delivery: extending the platform with Adobe App Builder, connecting it to the systems around it, and keeping storefronts fast.",
  "I'm Adobe Commerce certified, and I'm interested in practical ways AI can help commerce teams ship better work.",
];

// ─── Contact ─────────────────────────────────────────────────────────────────

export const contact = {
  // TODO: add your public email address when you're ready, e.g. "you@example.com".
  //       While this is "", no email link appears anywhere on the site.
  email: "",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rishikeshkumargiri/",
      handle: "rishikeshkumargiri",
    },
    {
      label: "GitHub",
      href: "https://github.com/rishikgiri",
      handle: "rishikgiri",
    },
  ] satisfies SocialLink[],
};

// ─── What I do (home page) ───────────────────────────────────────────────────
// TODO: REVIEW — short descriptions are drafts; edit to match how you describe your work.

export const focusAreas: FocusArea[] = [
  {
    title: "Adobe Commerce",
    icon: "cart",
    description:
      "Building and extending Adobe Commerce / Magento 2 stores: custom modules, integrations and platform architecture.",
    points: ["Custom modules & extensions", "Solution architecture", "Performance with Redis, Varnish & OpenSearch", "Hyvä & PWA Studio front ends"],
  },
  {
    title: "Headless storefronts with EDS",
    icon: "zap",
    description:
      "Fast, composable storefronts on Adobe Edge Delivery Services, using drop-in commerce blocks on top of Adobe Commerce.",
    points: ["Commerce drop-in blocks", "Core Web Vitals first", "SEO-friendly, composable front ends"],
  },
  {
    title: "App Builder integrations",
    icon: "plug",
    description:
      "Out-of-process extensions and integrations with Adobe App Builder that connect Adobe Commerce to the other systems a business runs on.",
    points: ["Adobe I/O Events", "REST & GraphQL APIs", "Serverless actions", "Admin UI extensions"],
  },
  {
    title: "AI",
    icon: "sparkles",
    description:
      "Applying AI where it helps: developer productivity, content and catalog workflows, and smarter commerce experiences.",
    points: ["AI-assisted development & review", "Catalog & content automation", "Practical adoption over hype"],
  },
];

// ─── How I work (home + about) ───────────────────────────────────────────────

export const principles: Principle[] = [
  {
    title: "Architecture first",
    icon: "layers",
    description: "The right extension point beats the quickest hack. Systems should be easy to understand and extend.",
  },
  {
    title: "Review as mentoring",
    icon: "eye",
    description: "Code review is where teams level up — clear feedback, shared standards, fewer surprises in production.",
  },
  {
    title: "Performance is a feature",
    icon: "gauge",
    description: "Fast storefronts convert better. Speed and Core Web Vitals are requirements, not afterthoughts.",
  },
  {
    title: "Ship, measure, improve",
    icon: "rocket",
    description: "Small, safe, frequent releases with feedback loops, instead of risky big-bang launches.",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    key: "commerce",
    title: "Commerce & platforms",
    icon: "cart",
    items: ["Adobe Commerce", "Magento 2", "Adobe App Builder", "Edge Delivery Services (EDS)", "WordPress"],
  },
  {
    key: "languages",
    title: "Languages & frameworks",
    icon: "code",
    items: ["PHP", "JavaScript", "SQL", "Node.js", "jQuery"],
  },
  {
    key: "frontend",
    title: "Front end & APIs",
    icon: "layers",
    items: ["React", "Hyvä Themes", "PWA Studio", "GraphQL", "REST APIs"],
  },
  {
    key: "infra",
    title: "Infrastructure & performance",
    icon: "server",
    items: ["Docker", "AWS", "Redis", "Varnish", "OpenSearch", "Elasticsearch", "RabbitMQ", "Adobe I/O Events"],
  },
  {
    key: "data_tools",
    title: "Data & tools",
    icon: "database",
    items: ["MySQL", "Git", "GitHub"],
  },
  {
    key: "ai",
    title: "AI tools",
    icon: "bot",
    items: ["Claude", "ChatGPT", "GitHub Copilot", "Cursor"],
  },
];

// ─── Certification ───────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    // TODO: replace with the exact certificate title,
    //       e.g. the full name shown on your Adobe / Credly certificate.
    name: "Adobe Commerce certified",
    issuer: "Adobe",
    // TODO: year earned, e.g. "2024".
    year: "",
    // TODO: public verification URL (e.g. Credly badge link).
    credentialUrl: "",
  },
];

// ─── Experience timeline (About page) ────────────────────────────────────────
// TODO: add your roles, newest first. The timeline is hidden while this is empty.
// Example shape (do not uncomment as-is — fill in real details):
// {
//   role: "Tech Lead",
//   company: "Company name",
//   start: "2022",
//   end: "Present",
//   summary: "One sentence on scope.",
//   highlights: ["Something you shipped", "Something you led"],
// },

export const experience: ExperienceItem[] = [];

// ─── Projects ────────────────────────────────────────────────────────────────
// TODO: add real projects. While this is empty, the Projects page, nav tab,
//       home "Featured projects" section and "View Projects" button are hidden.
// Set `featured: true` on up to 3 projects to show them on the home page.
// Example shape (do not uncomment as-is — fill in real details):
// {
//   slug: "eds-storefront",
//   title: "Project title",
//   problem: "What problem it solved.",
//   role: "What you did.",
//   stack: ["Adobe Commerce", "EDS"],
//   links: { live: "https://…", repo: "https://github.com/…" },
//   featured: true,
// },

export const projects: Project[] = [];

// ─── Derived helpers (no need to edit) ───────────────────────────────────────

export const hasProjects = projects.length > 0;
export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
export const hasExperience = experience.length > 0;
export const hasEmail = contact.email.trim().length > 0;
