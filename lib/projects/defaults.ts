import type { Project, ProjectStatus } from "./types";

type Seed = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProjectStatus;
  tech_stack: string[];
  website_url?: string;
  featured?: boolean;
};

// Mirrors the rows in supabase/migrations/20261214000000_portfolio_projects.sql.
// Used only when the projects table can't be read, so the portfolio never
// renders empty. Once the database is up, /admin/projects is the source of truth.
const seeds: Seed[] = [
  {
    slug: "inventra",
    name: "Inventra",
    tagline: "Retail Operations Platform",
    description: "Inventory and point-of-sale software for small and medium businesses, sold as Royal Inventra: stock control, sales, supplier orders, profit analytics and reporting, on the web and in a companion phone app.",
    category: "Business Management",
    status: "live",
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Supabase", "Expo (React Native)"],
    website_url: "https://www.royalinventra.com.ng",
    featured: true,
  },
  {
    slug: "fraudshield-ai",
    name: "FraudShield AI",
    tagline: "AI-Powered Trust & Risk Platform",
    description: "A fraud monitoring dashboard with transaction risk scoring, case management, a rules engine, reports and an audit log. It currently runs on a simulated transaction feed, with a companion phone app.",
    category: "Security & AI",
    status: "in_development",
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Expo (React Native)"],
    website_url: "https://fraudshield.royalmancloud.com",
    featured: true,
  },
  {
    slug: "forex-ai",
    name: "Forex AI",
    tagline: "AI Market Intelligence Platform",
    description: "My forex analysis and trading automation system. It monitors markets across several timeframes, applies risk limits before any order, and reports through a web dashboard and a phone app.",
    category: "Financial Technology",
    status: "live",
    tech_stack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Expo (React Native)"],
    featured: true,
  },
  {
    slug: "royalman-digital-concepts",
    name: "Royalman Digital Concepts",
    tagline: "Digital business & technology brand",
    description: "My digital business and technology brand: websites and SEO services in Abuja, and the home for the products and platforms I build.",
    category: "Brand",
    status: "live",
    tech_stack: ["React", "Vite", "Tailwind CSS"],
    website_url: "https://rdc.royalmancloud.com",
  },
  {
    slug: "royalman-cloud",
    name: "Royalman Cloud",
    tagline: "Domains, hosting & cloud",
    description: "A domain and hosting platform running on its own server: domain registration, website hosting with deploys from GitHub, managed databases, backups, a CDN and a customer control panel.",
    category: "Cloud Infrastructure",
    status: "live",
    tech_stack: ["Fastify", "Next.js", "PostgreSQL", "Linux"],
    website_url: "https://royalmancloud.com",
  },
  {
    slug: "wealthora",
    name: "Wealthora",
    tagline: "Digital wealth platform",
    description: "A digital wealth platform concept.",
    category: "Financial Technology",
    status: "planned",
    tech_stack: [],
  },
  {
    slug: "wealthorabet",
    name: "WealthoraBet",
    tagline: "Betting & digital services",
    description: "A sports betting site with member accounts, a funded wallet, fixed-odds singles and accumulators, role-based administration and an audit log.",
    category: "Digital Services",
    status: "live",
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    website_url: "https://www.wealthorabet.com",
  },
  {
    slug: "vidora-ai",
    name: "Vidora AI",
    tagline: "AI video creation",
    description: "A video creation studio in progress. Photo slideshows with beat-matched timing and a personal music and sound library work today.",
    category: "Artificial Intelligence",
    status: "in_development",
    tech_stack: ["React", "Vite", "TypeScript", "Express", "Prisma", "Expo (React Native)"],
    website_url: "https://vidora-ai-web.vercel.app",
  },
  {
    slug: "royal-vpn",
    name: "Royal-VPN",
    tagline: "Fast, private VPN for Android",
    description: "A VPN service with an Android app, its own exit servers, in-app payments, a customer website and an admin control panel.",
    category: "Security",
    status: "live",
    tech_stack: ["Expo (React Native)", "Next.js", "TypeScript", "Express", "PostgreSQL"],
    website_url: "https://royal-vpn.royalmancloud.com",
  },
  {
    slug: "royal-chat",
    name: "Royal Chat",
    tagline: "Messaging, voice and video calls",
    description: "A messaging platform for web and Android: direct and group chats, optional end-to-end encrypted chats, voice and video calls, statuses, live streaming, communities and business profiles.",
    category: "Communication",
    status: "live",
    tech_stack: ["Next.js", "TypeScript", "Expo (React Native)", "PostgreSQL", "WebRTC"],
    website_url: "https://royalchat.royalmancloud.com",
  },
  {
    slug: "school-website-system",
    name: "School Website System",
    tagline: "Website and admin panel for schools",
    description: "A reusable school website with admissions, news, gallery and an admin panel. Each school gets its own name, colours, logo and class levels. The link opens a demo school.",
    category: "Education",
    status: "live",
    tech_stack: ["PHP", "SQLite"],
    website_url: "https://h-hbh86cv.royalmancloud.com/school-demo/",
  },
  {
    slug: "scamshield",
    name: "ScamShield",
    tagline: "Scam and phishing checker",
    description: "A web app and browser extension that scans a page for scams, phishing and fakes.",
    category: "Security",
    status: "in_development",
    tech_stack: ["React", "Vite", "Browser extension"],
  },
  {
    slug: "royal-dating",
    name: "Royal Dating",
    tagline: "Mobile dating app",
    description: "A mobile dating app with its own backend service.",
    category: "Social",
    status: "in_development",
    tech_stack: ["Expo (React Native)", "Express", "MongoDB"],
  },
  {
    slug: "royalman-business-app",
    name: "Royalman Business App",
    tagline: "Shop and business management prototype",
    description: "An early business management prototype covering sales, stock, suppliers, payroll, a debt book and an online store.",
    category: "Business Management",
    status: "archived",
    tech_stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Supabase"],
  },
];

export const fallbackProjects: Project[] = seeds.map((s, i) => ({
  id: `fallback-${s.slug}`,
  slug: s.slug,
  name: s.name,
  tagline: s.tagline,
  description: s.description,
  category: s.category,
  status: s.status,
  logo_url: null,
  cover_url: null,
  screenshots: [],
  tech_stack: s.tech_stack,
  website_url: s.website_url ?? null,
  download_url: null,
  featured: s.featured ?? false,
  display_order: i + 1,
  seo_title: null,
  seo_description: null,
  published: true,
  deleted_at: null,
  created_at: "2026-10-26T00:00:00.000Z",
  updated_at: "2026-10-26T00:00:00.000Z",
}));
