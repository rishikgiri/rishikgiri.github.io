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

export type FocusArea = {
  title: string;
  /** File-name style label shown on the card, e.g. "commerce.php" */
  file: string;
  description: string;
};

export type SkillGroup = {
  /** Key shown in the JSON-style card header, e.g. "commerce" */
  key: string;
  title: string;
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
    file: "commerce.php",
    description:
      "Building and extending Adobe Commerce / Magento 2 stores: custom modules, integrations and platform architecture.",
  },
  {
    title: "Headless storefronts with EDS",
    file: "storefront.js",
    description:
      "Fast, composable storefronts on Adobe Edge Delivery Services, using drop-in commerce blocks on top of Adobe Commerce.",
  },
  {
    title: "App Builder integrations",
    file: "integrations.ts",
    description:
      "Out-of-process extensions and integrations with Adobe App Builder that connect Adobe Commerce to the other systems a business runs on.",
  },
  {
    title: "AI",
    file: "ai.md",
    description:
      "Applying AI where it helps: developer productivity, content and catalog workflows, and smarter commerce experiences.",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    key: "commerce",
    title: "Commerce",
    items: ["Adobe Commerce", "Magento 2", "Adobe App Builder", "Edge Delivery Services (EDS) Storefront"],
  },
  {
    key: "languages",
    title: "Languages",
    items: ["JavaScript", "PHP", "SQL"],
  },
  {
    key: "frameworks",
    title: "Frameworks & platforms",
    items: ["Node.js", "jQuery", "WordPress"],
  },
  {
    key: "data_tools",
    title: "Data & tools",
    items: ["MySQL", "Git", "GitHub"],
  },
  {
    key: "ai",
    title: "AI",
    // TODO: optional — list specific AI tools / models / frameworks you use.
    items: ["AI"],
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
