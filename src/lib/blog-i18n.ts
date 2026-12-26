import type { Lang } from "@/lib/lang";
import type { BlogPost } from "@/lib/site-data";

/* ====================================================================
   BLOG I18N — language-aware post metadata

   Post *bodies* are authored Persian long-form content and stay as
   written. Everything the reader SEES around and about a post —
   title, excerpt, category, level, tags, date, reading time — is
   resolved through this module so English mode renders fully English.

   Design notes:
   • Category / level / tag EN values live in central maps (single
     source of truth) instead of 30 per-post edits; unknown values
     fall back to themselves (they are usually already Latin).
   • Dates are formatted from dateISO with Intl (Jalali for fa,
     Gregorian for en) so both languages always agree with machine
     dates (RSS / JSON-LD).
   • Reading time is parsed from the stored Persian display string
     ("۸ دقیقه مطالعه") and re-rendered per language.
   • Every helper is pure and takes `lang` explicitly, so both client
     components and server code can use them.
   ==================================================================== */

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Parse digits that may be Persian or Latin into a JS number. */
export function parseNumeric(text: string): number {
  const normalized = text.replace(
    /[۰-۹]/g,
    (d) => String(FA_DIGITS.indexOf(d))
  );
  const match = normalized.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

/** 5 → "۵" (fa) or "5" (en). */
export function fmtNum(n: number, lang: Lang): string {
  return lang === "fa"
    ? new Intl.NumberFormat("fa-IR").format(n)
    : String(n);
}

/* ------------------------------------------------------------------ */
/* Category / level / tag dictionaries                                 */
/* ------------------------------------------------------------------ */

const CATEGORY_EN: Record<string, string> = {
  "هوش مصنوعی و Agentها": "AI & Agents",
  "توسعه وب و فرانت‌اند": "Web & Frontend",
  "بک‌اند و API": "Backend & APIs",
  "پایگاه داده": "Databases",
  "عملکرد و بهینه‌سازی": "Performance & Optimization",
  "امنیت و حریم خصوصی": "Security & Privacy",
  "معماری و مهندسی نرم‌افزار": "Architecture & Software Engineering",
  "ابزارها و DevOps": "Tools & DevOps",
  "تجربه کاربری و طراحی": "UX & Design",
};

const CATEGORY_GROUPS: Record<string, string[]> = {
  "هوش مصنوعی و Agentها": [
    "هوش مصنوعی", "هوش مصنوعی و برنامه‌نویسی", "AI و کیفیت",
    "AI Agents", "AI Infrastructure",
  ],
  "توسعه وب و فرانت‌اند": [
    "Web Development", "Frontend", "JavaScript", "Full Stack",
  ],
  "بک‌اند و API": ["Backend", "Flask"],
  "پایگاه داده": ["Database"],
  "عملکرد و بهینه‌سازی": ["Performance", "Database Performance"],
  "امنیت و حریم خصوصی": ["امنیت", "امنیت وب", "Authentication", "Flask و امنیت"],
  "معماری و مهندسی نرم‌افزار": [
    "معماری وب", "مهندسی نرم‌افزار", "Workflow", "Testing",
    "مسیر برنامه‌نویسی", "مهارت‌های برنامه‌نویسی", "آینده برنامه‌نویسی",
  ],
  "ابزارها و DevOps": [
    "ابزارهای توسعه", "زیرساخت و انتشار", "Git و GitHub", "DevOps",
  ],
  "تجربه کاربری و طراحی": ["تجربه کاربری", "Accessibility"],
};

export const BLOG_CATEGORIES = Object.keys(CATEGORY_EN);

export function normalizeBlogCategory(category: string): string {
  for (const [normalized, values] of Object.entries(CATEGORY_GROUPS)) {
    if (normalized === category || values.includes(category)) return normalized;
  }
  return "معماری و مهندسی نرم‌افزار";
}

const TAG_GROUPS: Record<string, RegExp[]> = {
  "هوش مصنوعی و Agentها": [
    /ai|llm|agent|rag|embedding|prompt|mcp|a2a|model|inference|multimodal|token|context|tool calling|harness|eval|spec-driven|fine.?tuning|rerank|vector search|synthetic data/i,
  ],
  "React و Next.js": [
    /react|next\.js|server components|client components|ssr|ssg|isr|csr|hydration/i,
  ],
  "TypeScript و JavaScript": [
    /typescript|javascript|html|css|browser|webgpu|webassembly|wasm|component model|graphics|python|flask|fastapi/i,
  ],
  "Backend و API": [
    /api|backend|rest|webhook|rate limiting|http|error handling|validation|oauth|openid|pkce/i,
  ],
  "Database": [
    /database|sql|postgres|nosql|redis|index|query|orm|n\+1|transaction|acid|pagination|connection pool|prisma/i,
  ],
  "امنیت و حریم خصوصی": [
    /security|auth|passkey|webauthn|cors|csrf|cookie|csp|xss|authorization|privacy|least privilege|sandbox|injection|secrets/i,
  ],
  "عملکرد و بهینه‌سازی": [
    /performance|cache|revalidation|core web vitals|lcp|inp|cls|optimization|latency|throughput|time to first token/i,
  ],
  "DevOps و Git": [
    /docker|git|github|ci\/cd|devops|deployment|release|environment variables|container|automation|workflow|developer tools|supply chain/i,
  ],
  "کیفیت و تجربه کاربری": [
    /test|quality|accessibility|ux|ui|design|mock|fixture|code review|documentation|observability|monitoring|tracing|reliability|incident|loading|design tokens/i,
  ],
};

export const BLOG_TAGS = Object.keys(TAG_GROUPS);

export function normalizeBlogTag(tag: string): string {
  for (const [normalized, patterns] of Object.entries(TAG_GROUPS)) {
    if (patterns.some((pattern) => pattern.test(tag))) return normalized;
  }
  return "کیفیت و تجربه کاربری";
}

const LEVEL_EN: Record<string, string> = {
  "متوسط تا پیشرفته": "Intermediate to advanced",
  "متوسط": "Intermediate",
  "پیشرفته": "Advanced",
  "همه سطوح": "All levels",
};

const TAG_EN: Record<string, string> = {
  "هوش مصنوعی و Agentها": "AI & Agents",
  "React و Next.js": "React & Next.js",
  "TypeScript و JavaScript": "TypeScript & JavaScript",
  "Backend و API": "Backend & APIs",
  "Database": "Database",
  "امنیت و حریم خصوصی": "Security & Privacy",
  "عملکرد و بهینه‌سازی": "Performance & Optimization",
  "DevOps و Git": "DevOps & Git",
  "کیفیت و تجربه کاربری": "Quality & UX",
};


