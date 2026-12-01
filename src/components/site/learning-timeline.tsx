"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  Rocket,
  Route,
  type LucideIcon,
} from "lucide-react";

import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";
import { DepthRegion } from "@/components/site/depth-region";
import { SectionIndicator, SectionTitle } from "@/components/site/section-indicator";
import { TiltCard } from "@/components/site/tilt-card";

type TimelineMilestone = {
  step: string;
  icon: LucideIcon;
  eyebrow: { fa: string; en: string };
  title: { fa: string; en: string };
  meta: { fa: string; en: string };
  status: { fa: string; en: string };
  description: { fa: string; en: string };
  tags: string[];
  links?: { href: string; label: string; labelEn: string }[];
};

const milestones: TimelineMilestone[] = [
  {
    step: "01",
    icon: BookOpen,
    eyebrow: { fa: "پایه‌های وب", en: "WEB FOUNDATIONS" },
    title: { fa: "HTML، CSS و JavaScript", en: "HTML, CSS & JavaScript" },
    meta: { fa: "سبزلرن · دوره تکمیل‌شده", en: "Sabz Learn · Completed course" },
    status: { fa: "تکمیل‌شده", en: "COMPLETED" },
    description: {
      fa: "شروع از اصول وب؛ ساختاردهی صفحات با HTML، طراحی و استایل‌دهی با CSS و اضافه‌کردن تعامل با JavaScript.",
      en: "Starting with the fundamentals of the web: structuring pages with HTML, styling with CSS, and adding interactivity with JavaScript.",
    },
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    step: "02",
    icon: BrainCircuit,
    eyebrow: { fa: "نگاه گسترده‌تر به فناوری", en: "EXPLORING AI" },
    title: { fa: "Elements of AI", en: "Elements of AI" },
    meta: { fa: "Reaktor · ۲۹ ژوئیه ۲۰۲۴", en: "Reaktor · Jul 29, 2024" },
    status: { fa: "تکمیل‌شده", en: "COMPLETED" },
    description: {
      fa: "آشنایی با مفاهیم هوش مصنوعی و یادگیری ماشین، همراه با تمرین‌های عملی و درک کاربردهای این حوزه.",
      en: "An introduction to artificial intelligence and machine learning concepts, supported by practical exercises and real-world context.",
    },
    tags: ["Artificial Intelligence", "Machine Learning", "Problem Solving"],
  },
  {
    step: "03",
    icon: Code2,
    eyebrow: { fa: "تقویت منطق برنامه‌نویسی", en: "PROGRAMMING FUNDAMENTALS" },
    title: { fa: "Python Fundamentals", en: "Python Fundamentals" },
    meta: { fa: "Spektor · ۴ سپتامبر ۲۰۲۵", en: "Spektor · Sep 4, 2025" },
    status: { fa: "تکمیل‌شده", en: "COMPLETED" },
    description: {
      fa: "تمرکز روی مفاهیم پایه پایتون، ساختن ذهنیت برنامه‌نویسی و تقویت مهارت حل مسئله با تمرین‌های کاربردی.",
      en: "Building programming fundamentals with Python, strengthening problem-solving skills, and applying core concepts through hands-on exercises.",
    },
    tags: ["Python", "Programming Logic", "Fundamentals"],
  },
  {
    step: "04",
    icon: Rocket,
    eyebrow: { fa: "تمرکز فعلی", en: "CURRENT FOCUS" },
    title: { fa: "توسعه وب مدرن و فول‌استک", en: "Modern Web & Full-Stack Development" },
    meta: { fa: "در حال یادگیری و ساختن", en: "Learning by building" },
    status: { fa: "ادامه دارد", en: "IN PROGRESS" },
    description: {
      fa: "تمرکز روی TypeScript، React و Next.js؛ ترکیب رابط کاربری، منطق سمت سرور و داده برای ساخت تجربه‌هایی سریع، منظم و قابل توسعه.",
      en: "Focusing on TypeScript, React, and Next.js — bringing interfaces, server-side logic, and data together to build fast, maintainable, and scalable experiences.",
    },
    tags: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    step: "05",
    icon: Rocket,
    eyebrow: { fa: "یادگیری در دنیای واقعی", en: "REAL-WORLD BUILDING" },
    title: { fa: "از ایده تا محصول واقعی", en: "From Ideas to Real Products" },
    meta: { fa: "پروژه‌های عملی", en: "Selected projects" },
    status: { fa: "ساخته‌شده با کدنویسی", en: "BUILT WITH CODE" },
    description: {
      fa: "به‌کارگیری آموخته‌ها در پروژه‌هایی واقعی؛ از سامانه آموزشی و مدیریتی مدرسه تا فروشگاه آنلاین لوازم خانگی، با توجه به معماری، تجربه کاربری و انتشار محصول.",
      en: "Putting learning into practice through real products — from a school management and learning platform to a home-appliance store, with attention to architecture, user experience, and deployment.",
    },
    tags: ["Product Building", "Full-Stack", "UI/UX", "Deployment"],
    links: [
      {
        href: "/projects/madrese-shahid-ejhei",
        label: "سامانه مدرسه شهید اژه‌ای",
        labelEn: "Shahid Ejei School Platform",
      },
      {
        href: "/projects/marshall-store",
        label: "فروشگاه مارشال",
        labelEn: "Marshal Store",
      },
    ],
  },
];

export function LearningTimeline() {
  const { t, pick, lang } = useLang();

  return (
    <section id="learning-path" className="scroll-mt-24 pb-8 md:pb-16">
      <DepthRegion
        backdrop={
          <>
            <div className="absolute inset-0 rounded-[2.5rem] bg-primary/[0.07] blur-3xl dark:bg-primary/[0.13]" />
            <div className="depth-dot-grid absolute inset-0 rounded-[2.5rem]" />
          </>
        }
      >
        <div className="flex min-h-0 flex-row items-stretch gap-3 md:gap-6">
          <SectionIndicator icon={Route} iconSize={28} theme="about" />
          <div className="flex min-w-0 flex-1 flex-col gap-3 pb-1 md:gap-5">
            <div className="flex flex-col gap-2">
              <SectionTitle text={t("sec.learningPath")} theme="about" />
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-primary dark:bg-primary/[0.12]">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
                    DEVELOPER TIMELINE
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {lang === "fa"
                      ? "از اولین قدم‌ها تا ساخت محصولات واقعی"
                      : "From first steps to real-world products"}
                  </span>
                </div>
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                  {lang === "fa"
                    ? "این مسیر یک خط پایان ندارد؛ هر مرحله چیزی به تجربه‌ام اضافه می‌کند و ایده‌های تازه‌ای برای ساختن به وجود می‌آورد."
                    : "There is no finish line to this journey. Every step adds experience and creates new ideas worth building."}
                </p>
              </motion.div>
            </div>

            <ol className="relative space-y-4 md:space-y-5" aria-label={t("sec.learningPath")}>
              <div
                aria-hidden="true"
                className="absolute bottom-8 start-[17px] top-8 w-px bg-gradient-to-b from-primary/70 via-primary/30 to-transparent"
              />
              {milestones.map((item, index) => {
                const Icon = item.icon;
                const isCurrent = index === 3;
                const isProjects = Boolean(item.links?.length);

                return (
                  <motion.li
                    key={item.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      duration: 0.48,
                      delay: index * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex items-start gap-3 md:gap-4"
                  >
                    <div
                      className={cn(
                        "relative z-10 mt-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-card shadow-sm",
                        isCurrent
                          ? "border-primary/60 text-primary shadow-[0_0_22px_hsl(var(--primary)/0.18)]"
                          : "border-primary/25 text-primary"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <TiltCard
                        className="w-full"
                        lightClassName="rounded-2xl"
                        maxTilt={3.5}
                        glow
                      >
                        <article
                          className={cn(
                            "rounded-2xl border bg-card/90 p-4 shadow-sm transition-colors md:p-5",
                            isCurrent
                              ? "border-primary/35 dark:bg-card/95"
                              : "border-border/70 hover:border-primary/25"
                          )}
                        >
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-semibold tracking-widest text-primary">
                                {item.step}
                              </span>
                              <span className="h-1 w-1 rounded-full bg-primary/50" />
                              <span className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
                                {pick(item.eyebrow.fa, item.eyebrow.en)}
                              </span>
                            </div>
                            <span
                              className={cn(
                                "rounded-full border px-2.5 py-1 text-[9px] font-semibold tracking-wider",
                                isCurrent
                                  ? "border-primary/30 bg-primary/10 text-primary"
                                  : "border-border/70 bg-muted/50 text-muted-foreground"
                              )}
                            >
                              {pick(item.status.fa, item.status.en)}
                            </span>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <h3 className="text-base font-bold tracking-tight text-foreground md:text-lg">
                              {pick(item.title.fa, item.title.en)}
                            </h3>
                            <p className="text-xs font-medium text-primary/80">
                              {pick(item.meta.fa, item.meta.en)}
                            </p>
                            <p className="pt-1 text-sm leading-7 text-muted-foreground">
                              {pick(item.description.fa, item.description.en)}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-border/70 bg-muted/45 px-2.5 py-1 text-[10px] font-medium text-muted-foreground"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {isProjects ? (
                            <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                              {item.links?.map((link) => (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/[0.06] px-3 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary/45 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                  {pick(link.label, link.labelEn)}
                                  <ArrowUpRight className="h-3.5 w-3.5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </Link>
                              ))}
                            </div>
                          ) : null}
                        </article>
                      </TiltCard>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </DepthRegion>
    </section>
  );
}
