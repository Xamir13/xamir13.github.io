"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  CircleDot,
  Clock3,
  Code2,
  Command,
  Compass,
  ExternalLink,
  FolderGit2,
  Github,
  Layers3,
  Play,
  RefreshCw,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  X,
  Zap,
} from "lucide-react";

import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";
import { withBase } from "@/lib/paths";
import { profile, projects, type Project } from "@/lib/site-data";
import { TiltCard } from "@/components/site/tilt-card";

type PanelName = "overview" | "architecture" | "github" | "playground" | "now";
type CommandAction = {
  id: string;
  label: string;
  labelEn: string;
  description: string;
  descriptionEn: string;
  keywords: string;
  icon: React.ElementType;
  panel?: PanelName;
  anchor?: string;
  href?: string;
};

const STARTER_CODE = String.raw\`<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My mini playground</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      color: #e8fff3;
      font-family: Tahoma, sans-serif;
      background: radial-gradient(circle at top, #153c2b, #08110d 65%);
    }
    .card {
      width: min(100%, 360px);
      padding: 28px;
      border: 1px solid #2c8056;
      border-radius: 22px;
      background: #101d17;
      text-align: center;
      box-shadow: 0 20px 60px #0008;
    }
    .dot { color: #55e69a; font-size: 13px; }
    h1 { margin: 12px 0; font-size: 25px; }
    p { color: #a9c5b5; line-height: 1.8; }
    button {
      border: 0; border-radius: 12px; padding: 11px 18px;
      color: #062012; background: #55e69a;
      font-weight: 700; cursor: pointer;
    }
    #count { color: #55e69a; font-weight: 700; }
  </style>
</head>
<body>
  <main class="card">
    <span class="dot">● LIVE PREVIEW</span>
    <h1>سلام، توسعه‌دهنده!</h1>
    <p>کد را تغییر بده و نتیجه را در پیش‌نمایش ببین.</p>
    <button id="demo">روی من کلیک کن</button>
    <p>تعداد کلیک‌ها: <span id="count">0</span></p>
  </main>
  <script>
    let clicks = 0;
    document.querySelector("#demo").addEventListener("click", () => {
      clicks += 1;
      document.querySelector("#count").textContent = String(clicks);
    });
  </script>
</body>
</html>\`;

const commandIconClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary transition-colors group-hover:border-primary/35 group-hover:bg-primary/10";

function CommandButton({
  action,
  lang,
  onSelect,
  compact = false,
}: {
  action: CommandAction;
  lang: "fa" | "en";
  onSelect: (action: CommandAction) => void;
  compact?: boolean;
}) {
  const Icon = action.icon;
  const title = lang === "en" ? action.labelEn : action.label;
  const description =
    lang === "en" ? action.descriptionEn : action.description;

  return (
    <button
      type="button"
      onClick={() => onSelect(action)}
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border border-border/70 bg-card/75 text-start shadow-sm transition-all",
        "hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/[0.035] hover:shadow-[0_12px_35px_hsl(var(--primary)/0.08)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        compact ? "p-3" : "p-3.5 md:p-4"
      )}
    >
      <span className={commandIconClass}>
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-foreground">
          {title}
        </span>
        {!compact ? (
          <span className="mt-1 block line-clamp-1 text-xs leading-5 text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
    </button>
  );
}

function PanelHeading({
  eyebrow,
  title,
  description,
  onBack,
  lang,
}: {
  eyebrow: string;
  title: string;
  description: string;
  onBack: () => void;
  lang: "fa" | "en";
}) {
  const BackIcon = lang === "fa" ? ArrowRight : ArrowLeft;
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
          {eyebrow}
        </p>
        <h2 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
      >
        <BackIcon className="h-4 w-4" />
        {lang === "fa" ? "بازگشت به مرکز فرمان" : "Back to command center"}
      </button>
    </div>
  );
}

function ArchitectureExplorer({ lang }: { lang: "fa" | "en" }) {
  const [selectedSlug, setSelectedSlug] = React.useState(projects[0]?.slug ?? "");
  const selectedProject =
    projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  if (!selectedProject) return null;

  const architecture =
    (lang === "en"
      ? selectedProject.architectureEn ?? selectedProject.architecture
      : selectedProject.architecture) ??
    selectedProject.techAll.map((value, index) => ({
      label: lang === "fa" ? \`فناوری \${index + 1}\` : \`Technology \${index + 1}\`,
      value,
    }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {projects.map((project) => {
          const active = selectedProject.slug === project.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setSelectedSlug(project.slug)}
              aria-pressed={active}
              className={cn(
                "rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors",
                active
                  ? "border-primary/45 bg-primary/10 text-primary"
                  : "border-border/70 bg-card/70 text-muted-foreground hover:border-primary/25 hover:text-foreground"
              )}
            >
              {lang === "en" ? project.titleEn ?? project.title : project.title}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(240px,0.9fr)]">
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-4 md:p-5">
          <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative mb-5 flex items-center gap-3">
            <span className={commandIconClass}>
              <Workflow className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-bold">
                {lang === "en" ? "System layers" : "لایه‌های سیستم"}
              </h3>
              <p className="text-xs text-muted-foreground">
                {lang === "en"
                  ? "A quick map of the selected project"
                  : "نمایی سریع از اجزای پروژه انتخاب‌شده"}
              </p>
            </div>
            <span className="ms-auto rounded-lg border border-primary/20 bg-primary/[0.07] px-2 py-1 font-mono text-[10px] text-primary">
              {String(architecture.length).padStart(2, "0")} NODES
            </span>
          </div>

          <div className="relative space-y-2.5">
            {architecture.map((node, index) => (
              <motion.div
                key={\`\${node.label}-\${index}\`}
                initial={{ opacity: 0, x: lang === "fa" ? 12 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: index * 0.035 }}
                className="relative flex items-center gap-3 rounded-xl border border-border/60 bg-background/75 p-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/[0.09] font-mono text-[10px] font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold tracking-wide text-muted-foreground">
                    {node.label}
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-5 text-foreground">
                    {node.value}
                  </span>
                </span>
                <CircleDot className="h-3.5 w-3.5 shrink-0 text-primary/65" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
            <p className="text-[10px] font-bold tracking-[0.18em] text-primary">
              PROJECT OVERVIEW
            </p>
            <h3 className="mt-2 text-base font-bold">
              {lang === "en"
                ? selectedProject.titleEn ?? selectedProject.title
                : selectedProject.title}
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              {lang === "en"
                ? selectedProject.descriptionEn ?? selectedProject.description
                : selectedProject.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(lang === "en"
                ? selectedProject.tagsEn ?? selectedProject.tags
                : selectedProject.tags
              ).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/70 bg-muted/50 px-2 py-1 text-[10px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {selectedProject.liveUrl ? (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {lang === "fa" ? "دموی زنده" : "Live demo"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {selectedProject.githubUrl ? (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border/70 bg-background/70 px-3 text-xs font-bold text-foreground transition-colors hover:border-primary/35"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
};

type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: { commits?: unknown[]; action?: string; ref_type?: string };
};

function eventDescription(event: GitHubEvent, lang: "fa" | "en") {
  const repo = event.repo?.name?.split("/").pop() ?? "repository";
  switch (event.type) {
    case "PushEvent":
      return lang === "fa"
        ? \`ارسال کد به \${repo} · \${event.payload?.commits?.length ?? 0} تغییر\`
        : \`Pushed to \${repo} · \${event.payload?.commits?.length ?? 0} commits\`;
    case "CreateEvent":
      return lang === "fa"
        ? \`ایجاد \${event.payload?.ref_type ?? "مورد جدید"} در \${repo}\`
        : \`Created a \${event.payload?.ref_type ?? "new item"} in \${repo}\`;
    case "PullRequestEvent":
      return lang === "fa" ? \`فعالیت Pull Request در \${repo}\` : \`Pull request activity in \${repo}\`;
    case "IssuesEvent":
      return lang === "fa" ? \`فعالیت Issue در \${repo}\` : \`Issue activity in \${repo}\`;
    case "WatchEvent":
      return lang === "fa" ? \`ستاره‌دار کردن \${repo}\` : \`Starred \${repo}\`;
    case "ForkEvent":
      return lang === "fa" ? \`Fork کردن \${repo}\` : \`Forked \${repo}\`;
    default:
      return lang === "fa"
        ? \`فعالیت \${event.type.replace("Event", "")} در \${repo}\`
        : \`\${event.type.replace("Event", "")} activity in \${repo}\`;
  }
}

function GitHubActivity({ lang }: { lang: "fa" | "en" }) {
  const [repos, setRepos] = React.useState<GitHubRepo[]>([]);
  const [events, setEvents] = React.useState<GitHubEvent[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);

  React.useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    setLoading(true);
    setError(false);

    Promise.all([
      fetch("https://api.github.com/users/Xamir13/repos?sort=updated&per_page=6", {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      }),
      fetch("https://api.github.com/users/Xamir13/events/public?per_page=6", {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      }),
    ])
      .then(async ([reposResponse, eventsResponse]) => {
        if (!reposResponse.ok || !eventsResponse.ok) {
          throw new Error("GitHub API is temporarily unavailable");
        }
        const [repoData, eventData] = await Promise.all([
          reposResponse.json() as Promise<GitHubRepo[]>,
          eventsResponse.json() as Promise<GitHubEvent[]>,
        ]);
        if (!alive) return;
        setRepos(repoData);
        setEvents(eventData);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (!alive || (error instanceof Error && error.name === "AbortError")) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      alive = false;
      controller.abort();
    };
  }, [retry]);

  const dateLabel = (value: string) =>
    new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
      dateStyle: "medium",
    }).format(new Date(value));

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-border/70 bg-card/80 p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Github className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold">
              {lang === "fa" ? "آخرین مخازن عمومی" : "Recently updated repositories"}
            </h3>
          </div>
          <a
            href="https://github.com/Xamir13?tab=repositories"
            target="_blank"
            rel="noreferrer noopener"
            className="text-[10px] font-semibold text-primary hover:underline"
          >
            {lang === "fa" ? "همه مخازن" : "All repositories"}
          </a>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-[70px] animate-pulse rounded-xl bg-muted/70" />
            ))}
          </div>
        ) : repos.length ? (
          <div className="space-y-2">
            {repos.slice(0, 5).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/70 p-3 transition-colors hover:border-primary/30"
              >
                <FolderGit2 className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold">{repo.name}</span>
                  <span className="mt-1 block truncate text-[10px] text-muted-foreground">
                    {repo.language ?? (lang === "fa" ? "زبان ثبت نشده" : "No language set")}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground">
                  ★ {repo.stargazers_count}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground">
            {lang === "fa" ? "فعلاً مخزنی برای نمایش دریافت نشد." : "No repositories were returned."}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/80 p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold">
              {lang === "fa" ? "فعالیت‌های عمومی اخیر" : "Recent public activity"}
            </h3>
          </div>
          <span className="rounded-full border border-primary/20 bg-primary/[0.07] px-2 py-1 text-[9px] font-bold text-primary">
            LIVE API
          </span>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-[58px] animate-pulse rounded-xl bg-muted/70" />
            ))}
          </div>
        ) : events.length ? (
          <div className="space-y-2">
            {events.slice(0, 5).map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/70 p-3"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/[0.08] text-primary">
                  <GitHubEventIcon type={event.type} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold leading-5">
                    {eventDescription(event, lang)}
                  </span>
                  <span className="mt-1 block text-[10px] text-muted-foreground">
                    {dateLabel(event.created_at)}
                  </span>
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground">
            {lang === "fa" ? "فعالیت عمومی تازه‌ای برای نمایش وجود ندارد." : "No recent public events to show."}
          </p>
        )}
      </div>

      {error ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3 text-xs text-muted-foreground lg:col-span-2">
          <span>
            {lang === "fa"
              ? "دریافت اطلاعات از GitHub با محدودیت یا خطای موقت روبه‌رو شد."
              : "GitHub data is temporarily unavailable or rate-limited."}
          </span>
          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 font-semibold text-foreground hover:border-primary/30"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {lang === "fa" ? "تلاش دوباره" : "Retry"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function GitHubEventIcon({ type }: { type: string }) {
  if (type === "PushEvent") return <Code2 className="h-3.5 w-3.5" />;
  if (type === "CreateEvent") return <Sparkles className="h-3.5 w-3.5" />;
  return <GitHubFallbackIcon />;
}

function GitHubFallbackIcon() {
  return <GitHub className="h-3.5 w-3.5" />;
}

function CodePlayground({ lang }: { lang: "fa" | "en" }) {
  const [code, setCode] = React.useState(STARTER_CODE);
  const [preview, setPreview] = React.useState(STARTER_CODE);
  const [updated, setUpdated] = React.useState(false);

  const runCode = () => {
    setPreview(code);
    setUpdated(true);
  };

  const reset = () => {
    setCode(STARTER_CODE);
    setPreview(STARTER_CODE);
    setUpdated(false);
  };

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border border-border/70 bg-[#0c1410] shadow-xl">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.035] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ms-2 font-mono text-[10px] text-white/55">playground.html</span>
          </div>
          <span className="font-mono text-[9px] text-emerald-300/80">HTML / CSS / JS</span>
        </div>
        <textarea
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setUpdated(false);
          }}
          spellCheck={false}
          aria-label={lang === "fa" ? "ویرایشگر کد HTML" : "HTML code editor"}
          dir="ltr"
          className="min-h-[320px] w-full resize-y bg-transparent p-4 font-mono text-[11px] leading-6 text-emerald-100 outline-none selection:bg-emerald-400/25 md:min-h-[390px]"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.035] p-3">
          <span className="text-[10px] text-white/45">
            {lang === "fa" ? "کد داخل قاب ایزوله اجرا می‌شود." : "Runs inside an isolated sandbox."}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-[10px] font-semibold text-white/70 hover:bg-white/5"
            >
              <RefreshCw className="h-3 w-3" />
              {lang === "fa" ? "بازنشانی" : "Reset"}
            </button>
            <button
              type="button"
              onClick={runCode}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[10px] font-bold text-primary-foreground hover:opacity-90"
            >
              <Play className="h-3 w-3" />
              {lang === "fa" ? "اجرای کد" : "Run code"}
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
            <h3 className="text-xs font-bold">
              {lang === "fa" ? "پیش‌نمایش زنده" : "Live preview"}
            </h3>
          </div>
          <span className="text-[9px] text-muted-foreground">
            {updated
              ? lang === "fa"
                ? "نسخه جدید اجرا شد"
                : "Updated preview"
              : lang === "fa"
                ? "نمونه اولیه"
                : "Starter preview"}
          </span>
        </div>
        <iframe
          title={lang === "fa" ? "پیش‌نمایش کد" : "Code preview"}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={preview}
          className="h-[390px] w-full bg-[#09120d]"
        />
      </div>
    </div>
  );
}

function NowBuilding({ lang }: { lang: "fa" | "en" }) {
  const focusItems = [
    { label: "TypeScript", icon: Braces },
    { label: "Next.js", icon: Layers3 },
    { label: "Full-Stack", icon: Server },
    { label: "UI / UX", icon: Sparkles },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.9fr)]">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.11] via-card to-card p-5 md:p-6">
        <div className="absolute -end-8 -top-8 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-wide text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            {lang === "fa" ? "تمرکز فعلی" : "CURRENT FOCUS"}
          </span>
          <h3 className="mt-4 max-w-xl text-xl font-bold leading-relaxed md:text-2xl">
            {lang === "fa"
              ? "ساخت تجربه‌های وب مدرن، از معماری تا رابط کاربری"
              : "Building modern web experiences, from architecture to interface"}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            {lang === "fa"
              ? "تمرکز اصلی روی TypeScript و Next.js است؛ در کنار آن، کیفیت معماری، سرعت، دسترس‌پذیری و جزئیات تجربه کاربری هم اهمیت دارند."
              : "The main focus is TypeScript and Next.js, alongside architecture quality, performance, accessibility, and the details of user experience."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {focusItems.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/70 px-3 py-2 text-xs font-semibold"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/80 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-bold">
            {lang === "fa" ? "میز کار توسعه‌دهنده" : "Developer desk"}
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/70 p-3">
            <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-bold">
                {lang === "fa" ? "یادگیری با ساختن" : "Learning by building"}
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                {lang === "fa"
                  ? "تبدیل دانش فنی به پروژه‌های کاربردی و قابل استفاده."
                  : "Turning technical knowledge into useful, working products."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/70 p-3">
            <FolderGit2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-bold">
                {lang === "fa" ? "پروژه‌های منتخب" : "Selected projects"}
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                {projects
                  .map((project) =>
                    lang === "en"
                      ? project.titleEn ?? project.title
                      : project.title
                  )
                  .join(" · ")}
              </p>
            </div>
          </div>
          <a
            href="https://github.com/Xamir13"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/25 bg-primary/[0.07] px-3 py-3 text-xs font-bold text-primary transition-colors hover:bg-primary/10"
          >
            <Github className="h-4 w-4" />
            {lang === "fa" ? "مشاهده پروفایل GitHub" : "View GitHub profile"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function DeveloperCommandCenter() {
  const { lang, pick } = useLang();
  const [activePanel, setActivePanel] = React.useState<PanelName>("overview");
  const [query, setQuery] = React.useState("");
  const [welcomeOpen, setWelcomeOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const copy = {
    welcome: lang === "fa" ? "خوش اومدی به فضای توسعه!" : "Welcome to my developer workspace!",
    intro:
      lang === "fa"
        ? "اینجا فقط یک پروفایل نیست؛ یک محیط تعاملی برای کشف پروژه‌ها، بررسی معماری، دیدن فعالیت‌های واقعی و تجربه کدنویسی است."
        : "This is more than a portfolio — it is an interactive workspace to explore projects, inspect architecture, see real activity, and experiment with code.",
    search:
      lang === "fa"
        ? "دنبال چی می‌گردی؟ مثلاً معماری پروژه، GitHub یا کدنویسی..."
        : "What are you looking for? Try architecture, GitHub, or playground...",
    hint: lang === "fa" ? "برای جست‌وجو بنویس یا یکی از فرمان‌ها را انتخاب کن" : "Type to search or choose a command",
  };

  const actions: CommandAction[] = [
    {
      id: "architecture",
      label: "کاوش معماری پروژه‌ها",
      labelEn: "Explore project architecture",
      description: "لایه‌ها، فناوری‌ها و ارتباط اجزای پروژه را ببین.",
      descriptionEn: "Inspect layers, technologies, and project structure.",
      keywords: "معماری پروژه مدرسه مارشال دیتابیس api سرور",
      icon: Workflow,
      panel: "architecture",
    },
    {
      id: "github",
      label: "فعالیت زنده GitHub",
      labelEn: "Live GitHub activity",
      description: "مخازن و رویدادهای عمومی را مستقیماً از GitHub ببین.",
      descriptionEn: "Explore public repositories and events from GitHub.",
      keywords: "گیت هاب مخزن کامیت پوش ریپازیتوری stars",
      icon: Github,
      panel: "github",
    },
    {
      id: "playground",
      label: "محیط آزمایش کد",
      labelEn: "Code playground",
      description: "کد HTML، CSS و JavaScript را تغییر بده و اجرا کن.",
      descriptionEn: "Edit and run HTML, CSS, and JavaScript in a sandbox.",
      keywords: "کدنویسی کد ادیتور html css javascript preview",
      icon: Braces,
      panel: "playground",
    },
    {
      id: "now",
      label: "در حال ساخت و یادگیری",
      labelEn: "Now building & learning",
      description: "تمرکز فنی و پروژه‌های منتخب را مرور کن.",
      descriptionEn: "See current technical focus and selected projects.",
      keywords: "اکنون تمرکز یادگیری در حال ساخت nextjs typescript",
      icon: Zap,
      panel: "now",
    },
    {
      id: "projects",
      label: "رفتن به پروژه‌ها",
      labelEn: "Jump to projects",
      description: "نمونه‌کارها و جزئیات هر پروژه را ببین.",
      descriptionEn: "Browse selected work and detailed case studies.",
      keywords: "پروژه نمونه کار work portfolio",
      icon: FolderGit2,
      anchor: "projects",
    },
    {
      id: "learning",
      label: "مسیر یادگیری",
      labelEn: "Learning path",
      description: "مراحل یادگیری و دوره‌های ثبت‌شده را مرور کن.",
      descriptionEn: "Explore learning milestones and completed courses.",
      keywords: "آموزش مسیر یادگیری دوره timeline",
      icon: BookOpen,
      anchor: "learning-path",
    },
    {
      id: "blog",
      label: "مطالب و نوشته‌ها",
      labelEn: "Blog & writing",
      description: "مقاله‌ها و یادداشت‌های فنی را بخوان.",
      descriptionEn: "Read technical articles and notes.",
      keywords: "بلاگ مقاله نوشته blog",
      icon: BookOpen,
      href: "/blog",
    },
    {
      id: "contact",
      label: "ارتباط و همکاری",
      labelEn: "Contact & collaboration",
      description: "برای گفت‌وگو یا همکاری به بخش تماس برو.",
      descriptionEn: "Go to the contact section to start a conversation.",
      keywords: "ایمیل تماس ارتباط همکاری",
      icon: Compass,
      anchor: "contact",
    },
  ];

  const filteredActions = actions.filter((action) => {
    const text = [
      action.label,
      action.labelEn,
      action.description,
      action.descriptionEn,
      action.keywords,
    ]
      .join(" ")
      .toLocaleLowerCase();
    return text.includes(query.trim().toLocaleLowerCase());
  });

  const selectAction = (action: CommandAction) => {
    setQuery("");
    if (action.panel) {
      setActivePanel(action.panel);
      document.getElementById("command-center")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action.anchor) {
      document.getElementById(action.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action.href) {
      window.location.href = withBase(action.href);
    }
  };

  const returnHome = () => {
    setActivePanel("overview");
    setQuery("");
  };

  const returnHome = React.useCallback(() => {
    setActivePanel("overview");
    setQuery("");
  }, []);

  const dismissWelcome = React.useCallback(() => {
    setWelcomeOpen(false);
    try {
      sessionStorage.setItem("developer-center-welcomed", "1");
    } catch {
      // No persistent state is required for the workspace itself.
    }
  }, []);

  React.useEffect(() => {
    try {
      if (!sessionStorage.getItem("developer-center-welcomed")) {
        setWelcomeOpen(true);
      }
    } catch {
      setWelcomeOpen(true);
    }
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === "Escape") {
        setQuery("");
        if (welcomeOpen) dismissWelcome();
        else if (activePanel !== "overview") returnHome();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, welcomeOpen, dismissWelcome, returnHome]);

  return (
    <>
      <section
        id="command-center"
        className="relative isolate min-h-[78svh] scroll-mt-20 overflow-hidden border-b border-border/50"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -start-40 top-0 h-[34rem] w-[34rem] rounded-full bg-primary/[0.09] blur-[110px]" />
          <div className="absolute -end-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-emerald-400/[0.06] blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,hsl(var(--foreground)/0.035)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.035)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-14 pt-16 sm:px-6 md:px-8 md:pb-20 md:pt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.08] font-mono text-xs font-bold text-primary shadow-[0_0_28px_hsl(var(--primary)/0.12)]">
                {profile.avatarInitials}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">
                  {pick(profile.fullName, profile.fullNameEn)}
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {pick(profile.role, profile.roleEn)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                DEVELOPER WORKSPACE
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 text-[9px] font-mono text-muted-foreground sm:inline-flex">
                <Command className="h-3 w-3" />
                CTRL K
              </span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 text-center"
            >
              <p className="mb-3 text-[10px] font-bold tracking-[0.22em] text-primary">
                {lang === "fa" ? "یک پروفایل؛ چند مسیر برای کشف" : "ONE PROFILE · MANY WAYS TO EXPLORE"}
              </p>
              <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {copy.welcome}
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-muted-foreground md:text-base">
                {copy.intro}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="relative rounded-[1.65rem] border border-primary/20 bg-card/85 p-3 shadow-[0_24px_90px_hsl(var(--foreground)/0.08),0_0_55px_hsl(var(--primary)/0.08)] backdrop-blur-2xl md:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  <span>amirali@developer-workspace</span>
                  <span className="text-primary">~</span>
                </div>
                <span className="text-[9px] text-muted-foreground">
                  {lang === "fa" ? "جست‌وجوی فرمان" : "COMMAND SEARCH"}
                </span>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActivePanel("overview");
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && filteredActions[0]) {
                      event.preventDefault();
                      selectAction(filteredActions[0]);
                    }
                  }}
                  placeholder={copy.search}
                  aria-label={lang === "fa" ? "جست‌وجوی فرمان‌ها" : "Search commands"}
                  className="h-14 w-full rounded-2xl border border-primary/25 bg-background/85 ps-12 pe-24 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/75 focus:border-primary/65 focus:ring-4 focus:ring-primary/10 md:h-16 md:text-base"
                />
                <kbd className="absolute end-3 top-1/2 hidden -translate-y-1/2 rounded-lg border border-border bg-muted/70 px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground sm:block">
                  CTRL + K
                </kbd>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-[10px] text-muted-foreground">{copy.hint}</p>
                <button
                  type="button"
                  onClick={() => inputRef.current?.focus()}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline"
                >
                  {lang === "fa" ? "شروع جست‌وجو" : "Start searching"}
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {query.trim() ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-4 grid gap-2 md:grid-cols-2"
                  >
                    {filteredActions.length ? (
                      filteredActions.map((action) => (
                        <CommandButton
                          key={action.id}
                          action={action}
                          lang={lang}
                          onSelect={selectAction}
                          compact
                        />
                      ))
                    ) : (
                      <p className="rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground md:col-span-2">
                        {lang === "fa"
                          ? "فرمانی با این عبارت پیدا نشد؛ عبارت دیگری را امتحان کن."
                          : "No command matched. Try another search term."}
                      </p>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>

            {activePanel === "overview" ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-7"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-xs font-bold tracking-wide text-foreground">
                    {lang === "fa" ? "فرمان‌های سریع" : "QUICK COMMANDS"}
                  </h2>
                  <span className="text-[9px] font-mono text-muted-foreground">
                    {lang === "fa" ? "انتخاب کن و وارد شو" : "SELECT TO EXPLORE"}
                  </span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {actions.slice(0, 4).map((action) => (
                    <CommandButton
                      key={action.id}
                      action={action}
                      lang={lang}
                      onSelect={selectAction}
                    />
                  ))}
                </div>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {actions.slice(4).map((action) => (
                    <CommandButton
                      key={action.id}
                      action={action}
                      lang={lang}
                      onSelect={selectAction}
                      compact
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}

            <AnimatePresence mode="wait">
              {activePanel !== "overview" ? (
                <motion.section
                  key={activePanel}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="mt-7 rounded-[1.65rem] border border-border/70 bg-card/65 p-4 shadow-xl backdrop-blur-xl md:p-6"
                >
                  {activePanel === "architecture" ? (
                    <>
                      <PanelHeading
                        eyebrow="PROJECT ARCHITECTURE EXPLORER"
                        title={lang === "fa" ? "معماری پروژه‌ها" : "Project architecture"}
                        description={
                          lang === "fa"
                            ? "یک نگاه لایه‌به‌لایه به فناوری‌ها و ساختار پروژه‌های واقعی."
                            : "A layer-by-layer look at the technologies and structure behind real projects."
                        }
                        onBack={returnHome}
                        lang={lang}
                      />
                      <ArchitectureExplorer lang={lang} />
                    </>
                  ) : null}

                  {activePanel === "github" ? (
                    <>
                      <PanelHeading
                        eyebrow="LIVE PUBLIC DATA"
                        title={lang === "fa" ? "فعالیت‌های GitHub" : "GitHub activity"}
                        description={
                          lang === "fa"
                            ? "اطلاعات عمومی مستقیماً از GitHub دریافت می‌شوند؛ اگر سرویس در دسترس نباشد، هیچ آماری حدس زده نمی‌شود."
                            : "Public data is fetched directly from GitHub. If the service is unavailable, no statistics are guessed."
                        }
                        onBack={returnHome}
                        lang={lang}
                      />
                      <GitHubActivity lang={lang} />
                    </>
                  ) : null}

                  {activePanel === "playground" ? (
                    <>
                      <PanelHeading
                        eyebrow="SANDBOXED CODE PLAYGROUND"
                        title={lang === "fa" ? "محیط آزمایش کد" : "Code playground"}
                        description={
                          lang === "fa"
                            ? "نمونه را تغییر بده، اجرا کن و خروجی را در قاب جداگانه ببین. کد داخل iframe ایزوله اجرا می‌شود."
                            : "Edit the starter, run it, and inspect the output in a separate sandboxed frame."
                        }
                        onBack={returnHome}
                        lang={lang}
                      />
                      <CodePlayground lang={lang} />
                    </>
                  ) : null}

                  {activePanel === "now" ? (
                    <>
                      <PanelHeading
                        eyebrow="NOW BUILDING"
                        title={lang === "fa" ? "در حال ساخت و یادگیری" : "Now building & learning"}
                        description={
                          lang === "fa"
                            ? "نمایی روشن از حوزه‌های تمرکز فنی و پروژه‌هایی که در این پروفایل معرفی شده‌اند."
                            : "A clear view of the technical focus areas and projects featured in this portfolio."
                        }
                        onBack={returnHome}
                        lang={lang}
                      />
                      <NowBuilding lang={lang} />
                    </>
                  ) : null}
                </motion.section>
              ) : null}
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {lang === "fa" ? "محیط تعاملی" : "Interactive workspace"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" />
                {lang === "fa" ? "میانبر Ctrl + K" : "Ctrl + K shortcut"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3 w-3 text-primary" />
                {lang === "fa" ? "فارسی و انگلیسی" : "Persian & English"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {welcomeOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) dismissWelcome();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="developer-welcome-title"
              className="relative w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-primary/25 bg-card p-6 shadow-[0_30px_120px_#0008] md:p-8"
            >
              <div className="absolute -end-12 -top-14 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
              <button
                type="button"
                onClick={dismissWelcome}
                aria-label={lang === "fa" ? "بستن پیام خوش‌آمدگویی" : "Close welcome message"}
                className="absolute end-4 top-4 z-10 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/[0.1] text-primary shadow-[0_0_30px_hsl(var(--primary)/0.15)]">
                  <Sparkles className="h-6 w-6" />
                </span>
                <p className="mt-5 text-[10px] font-bold tracking-[0.22em] text-primary">
                  DEVELOPER WORKSPACE · WELCOME
                </p>
                <h2 id="developer-welcome-title" className="mt-2 text-2xl font-bold leading-relaxed">
                  {lang === "fa" ? "سلام! خوش اومدی 👋" : "Hey! Welcome 👋"}
                </h2>
                <p className="mt-3 text-sm leading-8 text-muted-foreground">
                  {lang === "fa"
                    ? "به محیط تعاملی توسعه خوش اومدی. از اینجا می‌تونی پروژه‌ها رو از داخل معماری‌شون کشف کنی، فعالیت‌های واقعی GitHub رو ببینی، کد اجرا کنی و مسیر ساخت و یادگیری رو دنبال کنی."
                    : "Welcome to the interactive developer workspace. Explore project architecture, check real GitHub activity, run code, and follow the building and learning journey."}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {[
                    { icon: Workflow, label: lang === "fa" ? "معماری پروژه" : "Architecture" },
                    { icon: Github, label: lang === "fa" ? "فعالیت GitHub" : "GitHub activity" },
                    { icon: Braces, label: lang === "fa" ? "آزمایش کد" : "Code playground" },
                    { icon: Zap, label: lang === "fa" ? "در حال ساخت" : "Now building" },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/70 px-3 py-2.5 text-[11px] font-semibold text-muted-foreground"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {label}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={dismissWelcome}
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:opacity-95"
                >
                  {lang === "fa" ? "ورود به محیط توسعه" : "Enter workspace"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-center text-[10px] text-muted-foreground">
                  {lang === "fa"
                    ? "برای باز کردن فرمان‌ها از Ctrl + K استفاده کن."
                    : "Press Ctrl + K to focus the command search."}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
