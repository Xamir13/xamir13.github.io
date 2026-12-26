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
    /\bai\b|llm|agent|rag|embedding|prompt|mcp|a2a|model|inference|multimodal|token|context|tool calling|function calling|structured outputs|harness|eval|spec-driven|fine.?tuning|rerank|vector search|synthetic data|hybrid search|chunking|document processing|machine learning|golden dataset|dataset|orchestration|checkpointing|risk management|human oversight|streaming|fallback/i,
  ],
  "React و Next.js": [
    /react|next\.js|server components|client components|ssr|ssg|isr|csr|hydration/i,
  ],
  "TypeScript و JavaScript": [
    /typescript|javascript|html|css|browser|frontend|web development|webgpu|webassembly|wasm|component model|graphics|python|flask|fastapi|rendering|fonts|rtl|i18n|localization|persian|event loop|async|\bweb\b/i,
  ],
  "Backend و API": [
    /api|backend|rest|webhook|rate limiting|http|error handling|validation|openid|pkce|data fetching|serverless|queue|background jobs|worker|idempotency/i,
  ],
  "Database": [
    /database|sql|postgres|nosql|redis|index|query|orm|n\+1|transaction|acid|pagination|connection pool|prisma|explain|\bdata\b/i,
  ],
  "امنیت و حریم خصوصی": [
    /security|auth|passkey|webauthn|cors|csrf|cookie|csp|xss|authorization|privacy|least privilege|sandbox|injection|secrets|cryptography|\bjwt\b|session|file upload|owasp/i,
  ],
  "عملکرد و بهینه‌سازی": [
    /performance|cache|revalidation|core web vitals|lcp|inp|cls|optimization|latency|throughput|time to first token|\bcaching\b/i,
  ],
  "DevOps و Git": [
    /docker|git|github|ci\/cd|devops|deployment|release|environment variables|container|automation|workflow|developer tools|supply chain|feature flags|version control/i,
  ],
  "کیفیت و تجربه کاربری": [
    /test|quality|accessibility|ux|ui|design|mock|fixture|code review|documentation|observability|monitoring|tracing|reliability|incident|loading|design tokens|debugging|logging|metrics|developer experience|bug|software engineering|problem solving|technical debt|best practices|integration|playwright|architecture decision records|\barchitecture\b|software architecture|\bcomponent\b|\berror\b|docs|\bsearch\b|developer|career|programming|open source/i,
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



/* ------------------------------------------------------------------ */
/* Field resolvers                                                     */
/* ------------------------------------------------------------------ */

export function postTitle(post: BlogPost, lang: Lang): string {
  return lang === "en" && post.titleEn ? post.titleEn : post.title;
}

export function postExcerpt(post: BlogPost, lang: Lang): string {
  return lang === "en" && post.excerptEn ? post.excerptEn : post.excerpt;
}

export function postCategory(post: BlogPost, lang: Lang): string {
  const category = normalizeBlogCategory(post.category);
  return lang === "en" ? CATEGORY_EN[category] : category;
}

export function postLevel(post: BlogPost, lang: Lang): string {
  if (lang !== "en") return post.level;
  return LEVEL_EN[post.level] ?? post.level;
}

export function postTags(post: BlogPost, lang: Lang): string[] {
  const tags = [...new Set(post.tags.map(normalizeBlogTag))];
  return lang === "en" ? tags.map((tag) => TAG_EN[tag] ?? tag) : tags;
}

/** Translate a raw category key (for filter chips). */
export function translateCategory(category: string, lang: Lang): string {
  const normalized = normalizeBlogCategory(category);
  return lang === "en" ? CATEGORY_EN[normalized] : normalized;
}

/** Translate a raw tag key (for filter chips). */
export function translateTag(tag: string, lang: Lang): string {
  const normalized = normalizeBlogTag(tag);
  return lang === "en" ? TAG_EN[normalized] ?? normalized : normalized;
}

/** Format the stored ISO date in the active language. */
export function postDate(post: BlogPost, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(
      lang === "fa" ? "fa-IR" : "en-US",
      { dateStyle: "long" }
    ).format(new Date(post.dateISO));
  } catch {
    return lang === "en" ? post.dateISO : post.date;
  }
}

/** "۸ دقیقه مطالعه" (fa) / "8 min read" (en). */
export function postReadingTime(post: BlogPost, lang: Lang): string {
  const minutes = parseNumeric(post.readingTime);
  return lang === "fa"
    ? `${fmtNum(minutes, "fa")} دقیقه مطالعه`
    : `${minutes || 8} min read`;
}

/** Views line: "۱٬۲۳۴ بازدید" / "1,234 views". */
export function viewsLine(views: number, lang: Lang): string {
  const n =
    lang === "fa"
      ? new Intl.NumberFormat("fa-IR").format(views)
      : new Intl.NumberFormat("en-US").format(views);
  return lang === "fa" ? `${n} بازدید` : `${n} views`;
}

/** Match article text and the normalized taxonomy in either language. */
export function postMatchesQuery(post: BlogPost, q: string): boolean {
  if (!q) return true;
  const normalizedQuery = q.toLowerCase();
  const normalizedCategory = normalizeBlogCategory(post.category);
  const normalizedTags = [...new Set(post.tags.map(normalizeBlogTag))];
  return (
    post.title.includes(q) ||
    post.excerpt.includes(q) ||
    post.category.includes(q) ||
    normalizedCategory.includes(q) ||
    post.tags.some((tag) => tag.includes(q)) ||
    normalizedTags.some((tag) => tag.toLowerCase().includes(normalizedQuery)) ||
    (post.titleEn?.toLowerCase().includes(normalizedQuery) ?? false) ||
    (post.excerptEn?.toLowerCase().includes(normalizedQuery) ?? false) ||
    (CATEGORY_EN[normalizedCategory]?.toLowerCase().includes(normalizedQuery) ?? false) ||
    normalizedTags.some((tag) => (TAG_EN[tag] ?? "").toLowerCase().includes(normalizedQuery))
  );
}
