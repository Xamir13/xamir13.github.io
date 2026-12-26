import { aiBlogPosts } from "@/lib/blog-posts-ai";
import { aiBlogPostsLatest } from "@/lib/blog-posts-ai-latest";

import {
  AtSign,
  BadgeHelp,
  Brush,
  Briefcase,
  Coffee,
  CodeXml,
  FerrisWheel,
  FileDown,
  Github,
  Instagram,
  Layers,
  Lightbulb,
  Mail,
  Mountain,
  Rocket,
  Route,
  Send,
  Sparkles,
  User,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* هویت سایت — همه‌ی محتوای سایت از این فایل خوانده می‌شود             */
/* ------------------------------------------------------------------ */

export const profile = {
  username: "امیرعلی",
  usernameEn: "AmirAli",
  firstName: "امیرعلی",
  lastName: "طاهری",
  firstNameEn: "AmirAli",
  lastNameEn: "Taheri",
  fullName: "امیرعلی طاهری",
  fullNameEn: "AmirAli Taheri",
  role: "توسعه‌دهنده فول‌استک",
  roleEn: "Full-Stack Developer",
  bio: "توسعه‌دهنده‌ی نرم‌افزار و وب از اصفهان، ایران 🇮🇷. از ۱۳ سالگی مسیر برنامه‌نویسی رو با کنجکاوی و ساختن شروع کردم؛ امروز روی توسعه‌ی وب مدرن، TypeScript و Next.js تمرکز دارم. عاشق تبدیل ایده‌های خلاقانه به محصولات دیجیتال کاربردی، طراحی تجربه‌های کاربری جذاب و حل مسئله با کدنویسی هستم. برای من، هر پروژه فرصتی برای یادگیری، نوآوری و ساختن چیزی ارزشمندتره.",

bioEn: "Software & Web Developer from Isfahan, Iran 🇮🇷. I started my coding journey at 13, driven by curiosity and the desire to build. Today, I focus on modern web development, TypeScript, and Next.js. Passionate about turning creative ideas into meaningful digital products, crafting engaging user experiences, and solving real-world problems through code. To me, every project is an opportunity to learn, innovate, and build something that matters.",

email: "azazamir139@gmail.com",
  phone: "09394465148",
  location: "خمینی‌شهر، اصفهان، ایران",
  locationEn: "Khomeinishahr, Isfahan, Iran",
  avatarInitials: "ام",
  avatarImage: "/images/profile.png",
  heroCover: "/images/nature.png",
};

export const typedPhrases: string[] = [
  "سیستم‌هایی طراحی می‌کنم که مقیاس‌پذیرند.",
  "از ایده تا محصولِ زنده.",
  "منطقِ بک‌اند، ظرافتِ فرانت‌اند.",
  "ایده‌ها را به اثر تبدیل می‌کنم.",
  "کارایی، یک ویژگی است.",
  "کمتر حرف، بیشتر ساختن.",
  "سیستم‌های هوشمند، تجربه‌های روان.",

];

export const typedPhrasesEn: string[] = [
  "I design systems that scale.",
  "From idea to live product.",
  "Backend logic, frontend finesse.",
  "Turning ideas into impact.",
  "Performance is a feature.",
  "Less Talk, More Building.",
  "Intelligent Systems, Seamless Experiences.",

];

export const navItems: {
  href: string;
  label: string;
  labelEn: string;
  icon: LucideIcon;
}[] = [
  { href: "#projects", label: "کارها", labelEn: "Work", icon: Lightbulb },
  { href: "/blog", label: "بلاگ", labelEn: "Blog", icon: FerrisWheel },
  { href: "#about", label: "درباره من", labelEn: "About Me", icon: User },
  { href: "/resume", label: "رزومه", labelEn: "Résumé", icon: Briefcase },
  { href: "#contact", label: "تماس", labelEn: "Contact", icon: AtSign },
];

export const footerLinks: { href: string; label: string; labelEn: string }[] = [
  { href: "#projects", label: "پروژه‌ها", labelEn: "Projects" },
  { href: "#about", label: "درباره من", labelEn: "About Me" },
  { href: "#experience", label: "تجربه‌ها", labelEn: "Experience" },
  { href: "/blog", label: "بلاگ", labelEn: "Blog" },
  { href: "#contact", label: "تماس", labelEn: "Contact" },
];

export type Social = {
  id: string;
  name: string;
  nameEn: string;
  url: string;
  icon: LucideIcon;
  label?: string;
};

export const socials: Social[] = [
  { id: "github", name: "گیت‌هاب", nameEn: "GitHub", url: "https://github.com/azazamir139-glitch", icon: Github },
  {
    id: "instagram",
    name: "اینستاگرام",
    nameEn: "Instagram",
    url: "https://www.instagram.com/xamirlolcode139/",
    icon: Instagram,
    label: "@xamirlolcode139",
  },
  {
    id: "telegram",
    name: "تلگرام",
    nameEn: "Telegram",
    url: "https://t.me/Amirkakao",
    icon: Send,
    label: "@Amirkakao",
  },
  { id: "email", name: "ایمیل", nameEn: "Email", url: "mailto:azazamir139@gmail.com", icon: Mail },
];

/* ------------------------------------------------------------------ */
/* پروژه‌ها                                                            */
/* ------------------------------------------------------------------ */

export type ProjectTeamMember = { name: string; role: string };
export type ProjectRole = { name: string; description: string };
export type ProjectArchitecture = { label: string; value: string };

export type Project = {
  slug: string;
  title: string;
  /** English variants for the bilingual homepage card (detail pages stay Persian for now). */
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  tags: string[];
  tagsEn?: string[];
  icon: string;
  /** Live website URL. When absent the «دموی زنده» button renders disabled with an explanatory hint. */
  liveUrl?: string;
  githubUrl?: string;
  /** پروژه‌برگ fields (same presentation model as the reference) */
  overview: string;
  features: string[];
  techAll: string[];
  team: ProjectTeamMember[];
  /** English variants for the bilingual preview modal + detail page. */
  overviewEn?: string;
  featuresEn?: string[];
  rolesEn?: ProjectRole[];
  architectureEn?: ProjectArchitecture[];
  goalEn?: string;
  managementEn?: string[];
  supportEn?: string;
  designEn?: string;
  structureEn?: string[];
  teamEn?: ProjectTeamMember[];
  year?: string;
  /** Extended sections rendered on the detail page when present */
  roles?: ProjectRole[];
  architecture?: ProjectArchitecture[];
  goal?: string;
  management?: string[];
  support?: string;
  design?: string;
  structure?: string[];
};

export const projects: Project[] = [
  {
    slug: "madrese-shahid-ejhei",
    title: "مدرسه شهید اژه‌ای خمینی‌شهر",
    titleEn: "Shahid Ejei School of Khomeinishahr",
    description:
      "سامانه جامع آموزشی، مدیریتی و ارتباطی مدرسه با پنل‌های اختصاصی دانش‌آموزان، دبیران، مدیران و انجمن‌های دانش‌آموزی.",
    descriptionEn:
      "The school's all-in-one educational, management and communication system with dedicated panels for students, teachers, managers and student associations.",
    tags: ["Next.js 16", "JavaScript", "Prisma ORM", "PostgreSQL"],
    tagsEn: ["Next.js 16", "JavaScript", "Prisma ORM", "PostgreSQL"],
    icon: "/images/projects/samad-logo.png",
    liveUrl: "https://ejeischool.ir",
    githubUrl: "https://github.com/Xamir13/school-website",
    overview:
      "وب‌سایت مدرسه شهید اژه‌ای خمینی‌شهر یک سامانه جامع آموزشی، مدیریتی و ارتباطی است که با هدف یکپارچه‌سازی خدمات دیجیتال مدرسه و تسهیل ارتباط میان دانش‌آموزان، دبیران، مدیران و انجمن‌های دانش‌آموزی توسعه یافته است.\n\nاین سامانه مجموعه‌ای از امکانات آموزشی، مدیریتی، اطلاع‌رسانی و ارتباطی را در قالب پنل‌های اختصاصی و مبتنی بر سطح دسترسی کاربران ارائه می‌کند.",
    features: [
      "پنل اختصاصی دانش‌آموزان با دسترسی به امکانات و محتوای آموزشی",
      "پنل دبیران درسی برای مدیریت و انتشار منابع آموزشی",
      "پنل مدیریت مدرسه برای مدیریت کاربران، کلاس‌ها، دروس، دبیران و محتوای سامانه",
      "سیستم ارتباطی و گفت‌وگوی داخلی میان کاربران",
      "سامانه مدیریت انجمن‌های دانش‌آموزی",
      "مدیریت اعضا و درخواست‌های عضویت انجمن‌ها",
      "مدیریت اخبار، اطلاعیه‌ها و محتوای اطلاع‌رسانی مدرسه",
      "سیستم مدیریت و ارائه منابع و فایل‌های آموزشی",
      "مدیریت افتخارات، المپیادها و موفقیت‌های دانش‌آموزان",
      "گالری تصاویر و معرفی امکانات مدرسه",
      "سیستم گزارش‌گیری و نمایش آمار مدیریتی",
      "مدیریت دروس و ساختار آموزشی",
      "کنترل دسترسی کاربران بر اساس نقش و سطح دسترسی",
      "طراحی واکنش‌گرا برای رایانه، تبلت و تلفن همراه",
      "بخش Scientific Lessons برای ارائه محتوای علمی و آموزشی تعاملی",
    ],
    roles: [
      {
        name: "دانش‌آموز",
        description:
          "دسترسی به امکانات آموزشی، منابع، انجمن‌ها، ارتباطات و سایر خدمات مربوط به دانش‌آموز.",
      },
      {
        name: "دبیر درسی",
        description:
          "مدیریت و انتشار منابع آموزشی و دسترسی به امکانات مرتبط با کلاس‌ها و دروس اختصاص‌یافته.",
      },
      {
        name: "مدیر",
        description:
          "مدیریت جامع سامانه، کاربران، کلاس‌ها، دبیران، دروس، محتوا، گزارش‌ها و سایر بخش‌های مدیریتی.",
      },
      {
        name: "دبیر انجمن",
        description:
          "مدیریت اختصاصی انجمن شامل اطلاعات انجمن، دوره‌ها، رویدادها، اعضا، درخواست‌های عضویت، اطلاعیه‌ها و سایر امکانات مرتبط.",
      },
    ],
    architecture: [
      { label: "Application Framework", value: "Next.js 16، App Router" },
      { label: "Frontend", value: "Vanilla JavaScript SPA، HTML5، CSS3، Tailwind CSS" },
      { label: "Backend & API", value: "Next.js API Routes، Node.js Runtime" },
      { label: "Database & ORM", value: "PostgreSQL با Prisma ORM 6 در محیط Production؛ SQLite برای توسعه محلی و اجرای Standalone" },
      { label: "Authentication", value: "JWT (HS256) و مدیریت نشست سمت سرور" },
      { label: "Real-Time Communication", value: "Socket.IO mini-service با REST polling fallback" },
      { label: "File Storage", value: "Vercel Blob برای ذخیره‌سازی فایل‌های عمومی و خصوصی" },
      { label: "Deployment", value: "Vercel" },
      { label: "Typography", value: "Vazirmatn" },
    ],
    goal: "هدف اصلی این پروژه ایجاد یک زیرساخت دیجیتال یکپارچه برای مدرسه است که بتواند فرآیندهای آموزشی، مدیریتی، ارتباطی و اطلاع‌رسانی را در یک محیط متمرکز و قابل توسعه ارائه کند.\n\nاین سامانه با تمرکز بر ساختار ماژولار، کنترل دسترسی، تجربه کاربری مناسب و قابلیت توسعه طراحی شده است تا در آینده نیز امکان افزودن امکانات و سرویس‌های جدید به آن وجود داشته باشد.",
    overviewEn:
      "The Shahid Ejei School website of Khomeinishahr is an all-in-one educational, management and communication system built to unify the school's digital services and simplify communication between students, teachers, managers and student associations.\n\nThe system provides a set of educational, administrative, announcement and communication features through dedicated, permission-aware panels tailored to each user role.",
    featuresEn: [
      "Dedicated student panel with access to facilities and learning content",
      "Subject-teacher panel for managing and publishing learning resources",
      "School management panel for users, classes, courses, teachers and system content",
      "Internal messaging and communication system between users",
      "Student association management system",
      "Member management and association membership requests",
      "News, announcements and school-wide communication content",
      "Learning resource and file management system",
      "Honors, olympiads and student achievement management",
      "Photo gallery and school facilities showcase",
      "Reporting and management statistics dashboard",
      "Course and academic structure management",
      "Role-based access control for every user",
      "Responsive design for desktop, tablet and mobile",
      "Scientific Lessons section for interactive learning content",
    ],
    rolesEn: [
      {
        name: "Student",
        description:
          "Access to learning facilities, resources, associations, communications and other student services.",
      },
      {
        name: "Subject Teacher",
        description:
          "Managing and publishing learning resources and access to the classes and courses assigned to them.",
      },
      {
        name: "Manager",
        description:
          "Full management of the system, users, classes, teachers, courses, content, reports and all other administrative areas.",
      },
      {
        name: "Association Teacher",
        description:
          "Dedicated association management including association info, courses, events, members, membership requests, announcements and related features.",
      },
    ],
    architectureEn: [
      { label: "Application Framework", value: "Next.js 16, App Router" },
      { label: "Frontend", value: "Vanilla JavaScript SPA, HTML5, CSS3, Tailwind CSS" },
      { label: "Backend & API", value: "Next.js API Routes, Node.js Runtime" },
      { label: "Database & ORM", value: "PostgreSQL with Prisma ORM 6 in production; SQLite for local and standalone development" },
      { label: "Authentication", value: "JWT (HS256) with a server-side session registry" },
      { label: "Real-Time Communication", value: "Socket.IO mini-service with REST polling fallback" },
      { label: "File Storage", value: "Vercel Blob for public and private uploads" },
      { label: "Deployment", value: "Vercel" },
      { label: "Typography", value: "Vazirmatn" },
    ],
    goalEn:
      "The main goal of this project is to create a unified digital infrastructure for the school that can bring educational, administrative, communication and announcement processes into one centralized, extensible environment.\n\nWith a focus on a modular structure, access control, a smooth user experience and future extensibility, the system is designed so new features and services can keep being added over time.",
    teamEn: [{ name: "AmirAli Taheri", role: "Full-Stack Developer" }],
    techAll: [
      "Next.js 16",
      "Node.js",
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Tailwind CSS",
      "Prisma ORM 6",
      "PostgreSQL",
      "SQLite",
      "JWT (HS256)",
      "Socket.IO",
      "Vercel Blob",
      "Vercel",
    ],
    team: [{ name: "امیرعلی طاهری", role: "توسعه‌دهنده فول‌استک" }],
  },
  {
    slug: "marshall-store",
    title: "فروشگاه آنلاین لوازم خانگی مارشال",
    titleEn: "Marshall Home Appliances Online Store",
    description:
      "پلتفرم تخصصی معرفی و ارائه محصولات لوازم خانگی برند مارشال با جست‌وجو، دسته‌بندی، پشتیبانی مشتریان و تجربه‌ای مدرن و منظم.",
    descriptionEn:
      "A dedicated platform for Marshall home-appliance products with search, categories, customer support and a clean, modern experience.",
    tags: ["فروشگاه آنلاین", "پنل مدیریتی", "پشتیبانی مشتریان"],
    tagsEn: ["Online Store", "Admin Panel", "Customer Support"],
    icon: "/images/projects/marshal-logo.png",
    liveUrl: "https://marshal-store.vercel.app",
    githubUrl: "https://github.com/Xamir13/marshal-store",
    overview:
      "وب‌سایت مارشال یک پلتفرم تخصصی برای معرفی و ارائه محصولات لوازم خانگی برند مارشال است که با تمرکز بر معرفی حرفه‌ای محصولات، دسترسی آسان کاربران به اطلاعات، ارتباط با مجموعه و ارائه تجربه‌ای مدرن و منظم طراحی شده است.\n\nاین وب‌سایت علاوه بر معرفی محصولات و دسته‌بندی‌های مختلف، امکانات متنوعی برای جست‌وجو، بررسی محصولات، دریافت پشتیبانی و ارتباط مستقیم با مجموعه در اختیار کاربران قرار می‌دهد.\n\nدر این پلتفرم قیمت محصولات به‌صورت عمومی نمایش داده نمی‌شود و کاربران برای دریافت اطلاعات مربوط به قیمت و شرایط خرید می‌توانند از طریق بخش ارتباط با مجموعه و پشتیبانی اقدام کنند.",
    features: [
      "صفحه اصلی مدرن با ساختار چندبخشی",
      "هدر دو لایه با دسترسی سریع به بخش‌های اصلی",
      "جست‌وجوی محصولات",
      "نمایش دسته‌بندی‌های مختلف لوازم خانگی",
      "بخش محصولات منتخب",
      "معرفی پیشنهادهای ویژه",
      "نمایش محصولات و جزئیات تخصصی آن‌ها",
      "گالری تصاویر محصولات",
      "مشخصات و ویژگی‌های فنی محصولات",
      "بخش ویدئوهای معرفی",
      "استوری‌های ویدئویی",
      "بنرهای اسلایدی و محتوای تبلیغاتی",
      "سیستم جست‌وجو و دسترسی آسان به محصولات",
      "امکان دریافت اطلاعات قیمت از طریق ارتباط با مجموعه",
      "بخش پشتیبانی و ارتباط با مشتریان",
      "صفحه راهنمای خرید",
      "بخش درباره ما",
      "صفحه تماس با ما",
      "بخش برندها و دسته‌بندی محصولات",
      "سیستم عضویت و ورود کاربران",
      "پروفایل کاربری",
      "علاقه‌مندی‌ها",
      "سبد خرید و فرآیند خرید",
      "مدیریت سفارش‌ها و وضعیت سفارش",
      "سیستم نظرات و امتیازدهی",
      "نمایش محصولات مرتبط",
      "اعلان‌ها و اطلاع‌رسانی",
      "بخش پرسش‌های متداول",
      "فرم‌های ارتباطی",
      "فوتر سه‌ستونه با دسترسی به لینک‌ها و اطلاعات مجموعه",
    ],
    support:
      "یکی از بخش‌های مهم وب‌سایت مارشال، سیستم ارتباط و پشتیبانی مشتریان است. کاربران می‌توانند برای دریافت اطلاعات بیشتر درباره محصولات، قیمت، شرایط خرید و سایر موارد موردنیاز با مجموعه ارتباط برقرار کنند.\n\nساختار سایت به گونه‌ای طراحی شده است که مسیر دسترسی کاربر از مشاهده محصول تا دریافت اطلاعات و برقراری ارتباط با مجموعه ساده و قابل دسترس باشد.",
    management: [
      "مدیریت محصولات",
      "افزودن، ویرایش و حذف محصولات",
      "مدیریت تصاویر و مشخصات محصولات",
      "مدیریت دسته‌بندی‌ها",
      "مدیریت محتوای صفحات",
      "مدیریت بنرها و محتوای تبلیغاتی",
      "مدیریت سفارش‌ها",
      "مدیریت کاربران",
      "مدیریت نظرات و امتیازها",
      "مدیریت موجودی و اطلاعات محصولات",
      "مدیریت پیشنهادهای ویژه",
      "مدیریت اطلاعات تماس و پشتیبانی",
      "مشاهده گزارش‌ها و آمارهای مدیریتی",
    ],
    design:
      "طراحی مارشال بر پایه هویت بصری سفید، آبی و قرمز شکل گرفته است. استفاده از پس‌زمینه‌های روشن، رنگ اصلی آبی و رنگ قرمز برای تأکیدهای بصری، ساختاری منسجم و قابل تشخیص برای برند ایجاد کرده است.\n\nوب‌سایت به‌صورت واکنش‌گرا طراحی شده تا کاربران بتوانند در رایانه، تبلت و تلفن همراه تجربه‌ای یکپارچه و مناسب داشته باشند.",
    structure: [
      "محصولات",
      "دسته‌بندی‌ها",
      "پیشنهاد ویژه",
      "برندها",
      "راهنمای خرید",
      "درباره ما",
      "تماس با ما",
      "پشتیبانی",
    ],
    goal: "هدف اصلی پروژه مارشال ایجاد یک بستر دیجیتال حرفه‌ای برای معرفی محصولات لوازم خانگی، تقویت ارتباط با مشتریان، ارائه اطلاعات کامل محصولات و فراهم‌کردن یک تجربه کاربری مدرن و قابل اعتماد است.\n\nاین پروژه با تمرکز بر طراحی حرفه‌ای، دسترسی آسان، معرفی دقیق محصولات، پشتیبانی مشتریان و قابلیت توسعه در آینده طراحی شده است.",
    overviewEn:
      "The Marshall website is a dedicated platform for presenting the brand's home-appliance products, designed with a focus on professional product presentation, easy access to information, communication with the team and a clean, modern experience.\n\nBeyond product listings and categories, the site offers search, detailed product pages, customer support and direct contact with the team.\n\nProduct prices are not shown publicly on the platform; visitors can request pricing and purchase details through the contact and support sections.",
    featuresEn: [
      "Modern multi-section homepage",
      "Two-layer header with quick access to the main areas",
      "Product search",
      "Browse home-appliance categories",
      "Featured products section",
      "Special offers showcase",
      "Product pages with detailed specifications",
      "Product image galleries",
      "Technical specs and product features",
      "Product introduction videos",
      "Video stories",
      "Slide banners and promotional content",
      "Search system with easy product discovery",
      "Pricing information via the contact team",
      "Customer support and communication section",
      "Buying guide page",
      "About us page",
      "Contact us page",
      "Brands and product categories section",
      "User registration and login",
      "User profile",
      "Wishlist",
      "Shopping cart and checkout flow",
      "Order management and order status",
      "Reviews and rating system",
      "Related products",
      "Notifications and announcements",
      "FAQ section",
      "Contact forms",
      "Three-column footer with links and company information",
    ],
    supportEn:
      "One of the key parts of the Marshall website is its customer communication and support system. Visitors can reach the team for more information about products, pricing, purchase conditions and anything else they need.\n\nThe site structure is designed so the path from viewing a product to getting information and contacting the team stays simple and always within reach.",
    managementEn: [
      "Product management",
      "Adding, editing and removing products",
      "Managing product images and specifications",
      "Category management",
      "Page content management",
      "Banner and promotional content management",
      "Order management",
      "User management",
      "Review and rating management",
      "Inventory and product information management",
      "Special offers management",
      "Contact and support information management",
      "Management reports and statistics",
    ],
    designEn:
      "Marshall's design is built on a white, blue and red visual identity. Light backgrounds, blue as the primary color and red for visual accents create a coherent, instantly recognizable brand structure.\n\nThe website is fully responsive so users get a consistent, comfortable experience on desktop, tablet and mobile.",
    structureEn: [
      "Products",
      "Categories",
      "Special Offers",
      "Brands",
      "Buying Guide",
      "About Us",
      "Contact Us",
      "Support",
    ],
    goalEn:
      "The main goal of the Marshall project is to build a professional digital platform for presenting home-appliance products, strengthening customer relationships, providing complete product information and delivering a modern, trustworthy user experience.\n\nThe project was designed with a focus on professional presentation, easy access, accurate product information, customer support and future extensibility.",
    teamEn: [{ name: "AmirAli Taheri", role: "Full-Stack Developer" }],
    techAll: [],
    team: [{ name: "امیرعلی طاهری", role: "توسعه‌دهنده فول‌استک" }],
  },
];

/* ------------------------------------------------------------------ */
/* خدمات                                                               */
/* ------------------------------------------------------------------ */

export type Service = {
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "توسعه وب حرفه‌ای",
    titleEn: "Professional Web Development",
    description:
      "ساخت وب‌سایت‌های سریع، مدرن، امن و مقیاس‌پذیر با تمرکز بر تجربه کاربری و کیفیت کدنویسی.",
    descriptionEn:
      "Building fast, modern, secure and scalable websites with a focus on user experience and code quality.",
    icon: CodeXml,
  },
  {
    title: "مهندسی نرم‌افزار",
    titleEn: "Software Engineering",
    description:
      "طراحی و پیاده‌سازی نرم‌افزارهای قابل توسعه با معماری اصولی، کدنویسی تمیز و حل مسائل پیچیده.",
    descriptionEn:
      "Designing and implementing extensible software with solid architecture, clean code and complex problem solving.",
    icon: Rocket,
  },
  {
    title: "توسعه سمت سرور و پایگاه داده",
    titleEn: "Backend & Database Development",
    description:
      "ساخت سامانه‌های قدرتمند سمت سرور، رابط‌های برنامه‌نویسی و پایگاه‌های داده با تمرکز بر امنیت، سرعت و پایداری.",
    descriptionEn:
      "Building powerful server-side systems, APIs and databases with a focus on security, speed and reliability.",
    icon: Brush,
  },
  {
    title: "برنامه‌نویسی فول‌استک",
    titleEn: "Full-Stack Development",
    description:
      "توسعه کامل محصولات نرم‌افزاری از رابط کاربری و منطق برنامه تا سمت سرور، پایگاه داده و ارتباط میان بخش‌های مختلف سیستم.",
    descriptionEn:
      "End-to-end product development.",
    icon: BadgeHelp,
  },
];

/* ------------------------------------------------------------------ */
/* نکات جالب                                                           */
/* ------------------------------------------------------------------ */

export type FunFact = { text: string; textEn: string; icon: LucideIcon };

export const funFacts: FunFact[] = [
  {
    text: "از ۱۳ سالگی تقریباً هر روز کد می‌زنم؛ حتی روزهای امتحان. ⚡",
    textEn: "I've coded almost every day since I was 13 — even on exam days. ⚡",
    icon: Zap,
  },
  {
    text: "به‌جای پروژه‌های آموزشی تکراری، سراغ پروژه‌های واقعی می‌روم. 🛠",
    textEn: "Instead of repetitive tutorial projects, I go for real ones. 🛠",
    icon: Wrench,
  },
  {
    text: " قله‌ی صفه را با رفقا فتح کردم. 🏔️",
    textEn: "I climbed Mount Sofe with my friends. 🏔️",
    icon: Mountain,
  },
  {
    text: "بهترین ایده‌های برنامه‌نویسی‌ام همیشه نیمه‌شب می‌آیند. ☕",
    textEn: "My best coding ideas always arrive at midnight. ☕",
    icon: Coffee,
  },
];

/* ------------------------------------------------------------------ */
/* تجربه‌ها                                                            */
/* ------------------------------------------------------------------ */

export type Experience = {
  period: string;
  periodEn?: string;
  role: string;
  roleEn?: string;
  company: string;
  companyEn?: string;
  location?: string;
  locationEn?: string;
  description: string;
  descriptionEn?: string;
  /** Dedicated project-detail route the card/arrow navigates to. */
  projectSlug?: string;
};

export const experience: Experience[] = [
  {
    period: "پروژه ۰۱",
    periodEn: "Project 01",
    role: "توسعه‌دهنده فول‌استک",
    roleEn: "Full-Stack Developer",
    company: "مدرسه شهید اژه‌ای خمینی‌شهر",
    companyEn: "Shahid Ejei School of Khomeinishahr",
    location: "خمینی‌شهر، اصفهان",
    locationEn: "Khomeinishahr, Isfahan",
    description:
      "توسعه یک سامانه جامع آموزشی، مدیریتی و ارتباطی با پنل‌های اختصاصی دانش‌آموزان، دبیران، مدیران و انجمن‌های دانش‌آموزی، با تمرکز بر کنترل دسترسی، منابع آموزشی و ارتباطات داخلی.",
    descriptionEn:
      "Developed an all-in-one educational, management and communication system with dedicated panels for students, teachers, managers and student associations — focused on access control, learning resources and internal communications.",
    projectSlug: "madrese-shahid-ejhei",
  },
  {
    period: "پروژه ۰۲",
    periodEn: "Project 02",
    role: "توسعه‌دهنده فول‌استک",
    roleEn: "Full-Stack Developer",
    company: "فروشگاه مارشال",
    companyEn: "Marshall Store",
    description:
      "طراحی و توسعه یک پلتفرم حرفه‌ای معرفی و ارائه محصولات لوازم خانگی با امکانات جست‌وجو، دسته‌بندی محصولات، پشتیبانی مشتریان، مدیریت محتوا و تجربه کاربری واکنش‌گرا.",
    descriptionEn:
      "Designed and developed a professional home-appliance platform with product search, categories, customer support, content management and a responsive user experience.",
    projectSlug: "marshall-store",
  },
];

/* ------------------------------------------------------------------ */
/* تحصیلات                                                             */
/* ------------------------------------------------------------------ */

export type Education = {
  period?: string;
  degree: string;
  degreeEn?: string;
  school?: string;
  schoolEn?: string;
  location?: string;
  locationEn?: string;
  status?: string;
  statusEn?: string;
  focus?: string;
  highlights?: string;
  /** Short practical course summary shown on the front face between the
      title and the open hint (keeps the compact card balanced). */
  description?: string;
  descriptionEn?: string;
  /** Brand image shown inside the opened (flipped) card. Sabz Learn uses
      its official logo; the two courses use their dedicated provided brand
      images (University of Helsinki lockup / Spektor mascot) — the full
      certificate images stay exclusively in the Certificates section. */
  logo?: string;
};

export const education: Education[] = [
  {
    degree: "دوره HTML، CSS و JavaScript",
    degreeEn: "HTML, CSS & JavaScript Course",
    school: "سبز لرن",
    schoolEn: "Sabz Learn",
    location: "آنلاین",
    locationEn: "Online",
    status: "گذرانده‌شده.",
    statusEn: "Completed.",
    description:
      "دوره آنلاین مبانی وب؛ ساخت صفحات با HTML، استایل‌دهی با CSS و افزودن تعامل با جاوااسکریپت.",
    descriptionEn:
      "Online web-basics course: building pages with HTML, styling with CSS and adding interactivity with JavaScript.",
    logo: "/images/education/sabz-learn-logo.svg",
  },
  {
    degree: "دوره Reaktor با محوریت Element of AI",
    degreeEn: "Reaktor Course — Elements of AI",
    school: "Reaktor",
    location: "آنلاین",
    locationEn: "Online",
    status: "گذرانده‌شده.",
    statusEn: "Completed.",
    description:
      "دوره آنلاین مقدمات هوش مصنوعی و یادگیری ماشین همراه با تمرین‌های عملی؛ معادل ۲ واحد ECTS.",
    descriptionEn:
      "Online introduction to AI and machine learning with practical exercises — equal to 2 ECTS credits.",
    logo: "/images/education/helsinki-logo.png",
  },
  {
    degree: "دوره Spektor با محوریت Python Fundamentals",
    degreeEn: "Spektor Course — Python Fundamentals",
    school: "Spektor",
    location: "آنلاین",
    locationEn: "Online",
    status: "گذرانده‌شده.",
    statusEn: "Completed.",
    description:
      "دوره آنلاین مبانی پایتون؛ آشنایی با مفاهیم پایه زبان همراه با تمرین‌های کاربردی.",
    descriptionEn:
      "Online Python fundamentals course: core language concepts with hands-on, practical exercises.",
    logo: "/images/education/spektor-logo.png",
  },
];

/* ------------------------------------------------------------------ */
/* گواهینامه‌ها                                                        */
/* ------------------------------------------------------------------ */

export type Certification = {
  title: string;
  titleEn?: string;
  issuer: string;
  date?: string;
  dateEn?: string;
  credentialId?: string;
  url?: string;
  description?: string;
  descriptionEn?: string;
  image?: string;
  tags: string[];
  tagsEn?: string[];
};

export const certifications: Certification[] = [
  {
    title: "Python Fundamentals",
    issuer: "Spektor",
    date: "۴ سپتامبر ۲۰۲۵",
    dateEn: "Sep 4, 2025",
    description:
      "دوره‌ای با تمرکز بر مفاهیم بنیادی پایتون، اصول برنامه‌نویسی و تقویت مهارت حل مسئله با Python.",
    descriptionEn:
      "A course focused on Python's core concepts, programming fundamentals and strengthening problem-solving skills with Python.",
    url: "https://www.ilorez.dev/",
    image: "/images/certificates/python-fundamentals.png",
    tags: ["Python"],
  },
  {
    title: "المنت آف AI",
    titleEn: "Elements of AI",
    issuer: "Reaktor",
    date: "۲۹ ژوئیه ۲۰۲۴",
    dateEn: "Jul 29, 2024",
    description:
      "دوره‌ای با محوریت مفاهیم و کاربردهای هوش مصنوعی و آشنایی با رویکردهای نوین توسعه نرم‌افزار.",
    descriptionEn:
      "A course centered on the concepts and applications of artificial intelligence and modern approaches to software development.",
    url: "https://www.ilorez.dev/",
    image: "/images/certificates/elements-of-ai.png",
    tags: ["هوش مصنوعی"],
    tagsEn: ["AI"],
  },
];

/* ------------------------------------------------------------------ */
/* مهارت‌ها                                                            */
/* ------------------------------------------------------------------ */

export type SkillCategory = {
  /** Stable key (language-independent) used by the flip-card cube data. */
  id: string;
  title: string;
  titleEn: string;
  skills: { name: string; nameEn?: string; level?: string; levelEn?: string }[]
};

export const skills: SkillCategory[] = [
  {
    id: "langs",
    title: "زبان‌ها و فریم‌ورک‌ها",
    titleEn: "Languages & Frameworks",
    skills: [
      { name: "TypeScript", level: "پیشرفته", levelEn: "Advanced" },
      { name: "JavaScript", level: "پیشرفته", levelEn: "Advanced" },
      { name: "React.js", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Next.js", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Node.js", level: "پیشرفته", levelEn: "Advanced" },
      { name: "NestJS", level: "متوسط", levelEn: "Intermediate" },
      { name: "PostgreSQL", level: "پیشرفته", levelEn: "Advanced" },
      { name: "MongoDB", level: "متوسط", levelEn: "Intermediate" },
      { name: "Redis", level: "متوسط", levelEn: "Intermediate" },
      { name: "Python", level: "متوسط", levelEn: "Intermediate" },
      { name: "REST API", level: "پیشرفته", levelEn: "Advanced" },
      { name: "GraphQL", level: "متوسط", levelEn: "Intermediate" },
    ],
  },
  {
    id: "devops",
    title: "دواپس و سیستم",
    titleEn: "DevOps & System",
    skills: [
      { name: "لینوکس", nameEn: "Linux", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Docker", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Git", level: "پیشرفته", levelEn: "Advanced" },
      { name: "GitFlow", level: "پیشرفته", levelEn: "Advanced" },
      { name: "CI/CD", level: "متوسط", levelEn: "Intermediate" },
      { name: "Nginx", level: "متوسط", levelEn: "Intermediate" },
      { name: "Bash", level: "پیشرفته", levelEn: "Advanced" },
      { name: "شبکه", nameEn: "Networking", level: "متوسط", levelEn: "Intermediate" },
    ],
  },
  {
    id: "soft",
    title: "مهارت‌های نرم",
    titleEn: "Soft Skills",
    skills: [
      { name: "حل مسئله", nameEn: "Problem Solving" },
      { name: "کار تیمی", nameEn: "Teamwork" },
      { name: "تفکر انتقادی", nameEn: "Critical Thinking" },
      { name: "ارتباط مؤثر", nameEn: "Communication" },
      { name: "یادگیری مادام‌العمر", nameEn: "Lifelong Learning" },
      { name: "منتورینگ", nameEn: "Mentoring" },
    ],
  },
  {
    id: "tools",
    title: "ابزارها و تکنولوژی‌ها",
    titleEn: "Tools & Technologies",
    skills: [
      { name: "Prisma", level: "پیشرفته", levelEn: "Advanced" },
      { name: "TanStack Query", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Zustand", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Tailwind CSS", level: "پیشرفته", levelEn: "Advanced" },
      { name: "Figma", level: "متوسط", levelEn: "Intermediate" },
      { name: "Storybook", level: "متوسط", levelEn: "Intermediate" },
      { name: "Sentry", level: "متوسط", levelEn: "Intermediate" },
      { name: "Vitest", level: "متوسط", levelEn: "Intermediate" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* تماس                                                                */
/* ------------------------------------------------------------------ */

export const contactIntro =
  "پروژه‌ای در ذهن دارید، ایده‌ای برای همکاری، یا فقط می‌خواهید سلام کنید؟ خوشحال می‌شوم شنیدن از شما و گفت‌وگو درباره‌ی ساختن چیزهای معنادار با هم.";

export const contactIntroEn =
  "Have a project in mind, an idea for collaboration, or just want to say hi? I'd love to hear from you and talk about building meaningful things together.";

/* ------------------------------------------------------------------ */
/* بلاگ                                                               */
/* ------------------------------------------------------------------ */

export type BlogPost = {
  slug: string;
  title: string;
  /** English variant for the bilingual UI (falls back to the Persian title). */
  titleEn?: string;
  excerpt: string;
  /** English variant for the bilingual UI (falls back to the Persian excerpt). */
  excerptEn?: string;
  /** Category (دسته‌بندی) shown on cards and article meta. */
  category: string;
  /** Difficulty level (سطح). */
  level: string;
  date: string;
  /** ISO (Gregorian) date for machine consumption — RSS pubDate, JSON-LD. */
  dateISO: string;
  readingTime: string;
  tags: string[];
  content: string;
};

const originalBlogPosts: BlogPost[] = [
  {
    slug: "react-server-client-components-practical-guide",
    title: "Server و Client Components در React و Next.js؛ مرز درست میان سرور و مرورگر",
    titleEn: "Server and Client Components in React and Next.js: Drawing the Right Boundary",
    excerpt:
      "چطور منطق داده، دسترسی به منابع محرمانه و رابط تعاملی را میان سرور و مرورگر تقسیم کنیم؛ همراه با مثال، خطاهای رایج و یک الگوی ترکیبی.",
    excerptEn:
      "How to split data access, private logic and interactive UI between the server and browser, with examples, common mistakes and a practical composition pattern.",
    category: "معماری وب",
    level: "متوسط تا پیشرفته",
    date: "۱۰ آذر ۱۴۰۵",
    dateISO: "2026-12-01",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["React","Next.js","Server Components","Client Components","Architecture"],
    content: "در یک برنامه وب مدرن، همه کدها لازم نیست داخل مرورگر کاربر اجرا شوند. بخشی از رابط می‌تواند روی سرور آماده شود و فقط قسمت‌هایی که واقعاً به تعامل نیاز دارند به مرورگر بروند. شناخت این مرز یکی از مهم‌ترین تصمیم‌های معماری در پروژه‌های React و Next.js است.\n\n## تفاوت اصلی در یک نگاه\n\nServer Component در محیط سرور اجرا می‌شود. می‌تواند داده را از پایگاه داده یا سرویس داخلی دریافت کند و لازم نیست کد اجرایی آن برای مرورگر ارسال شود. Client Component برای تعامل‌هایی مثل کلیک، وضعیت محلی، رویدادهای فرم و APIهای مرورگر استفاده می‌شود.\n\nاین تقسیم‌بندی به معنی «صفحه سرور در برابر صفحه کلاینت» نیست؛ یک صفحه می‌تواند ترکیبی از هر دو باشد.\n\n## یک نمونه ساده\n\n~~~tsx\n// app/products/page.tsx — Server Component\nimport ProductFilter from \"./product-filter\";\n\nexport default async function ProductsPage() {\n  const products = await getPublicProducts();\n\n  return (\n    <main>\n      <h1>محصولات</h1>\n      <ProductFilter products={products} />\n    </main>\n  );\n}\n~~~\n\n~~~tsx\n// app/products/product-filter.tsx\n\"use client\";\n\nimport { useState } from \"react\";\n\nexport default function ProductFilter({ products }) {\n  const [query, setQuery] = useState(\"\");\n\n  const visible = products.filter((item) =>\n    item.name.toLowerCase().includes(query.toLowerCase())\n  );\n\n  return (\n    <section>\n      <input value={query} onChange={(event) => setQuery(event.target.value)} />\n      {/* نمایش visible */}\n    </section>\n  );\n}\n~~~\n\nدر این مثال، واکشی داده در سرور انجام می‌شود و فیلتر تعاملی در مرورگر قرار دارد. فقط داده لازم به کامپوننت کلاینتی می‌رسد.\n\n## مرز امنیتی را اشتباه نگیرید\n\nوجود یک کامپوننت سروری به‌تنهایی تمام مسیرهای امنیتی را امن نمی‌کند. هر API یا Server Action همچنان باید ورودی را اعتبارسنجی کند و مجوز کاربر را در سمت سرور بررسی کند. همچنین هر چیزی که به Client Component ارسال می‌شود، بالقوه برای کاربر قابل مشاهده است؛ کلید محرمانه یا داده خصوصی را در props قرار ندهید.\n\n## چه زمانی Client Component بسازیم؟\n\nفقط وقتی واقعاً به state، event handler، effect یا قابلیت‌های مرورگر نیاز دارید. قرار دادن کل درخت برنامه زیر یک مرز کلاینتی بزرگ، مزیت اجرای سرور را کم می‌کند و JavaScript بیشتری به مرورگر می‌فرستد.\n\n## چک‌لیست معماری\n\n- دریافت داده و دسترسی به منابع داخلی را تا حد امکان در سرور نگه دارید.\n- تعامل را به کوچک‌ترین بخش لازم محدود کنید.\n- props را ساده، قابل سریال‌سازی و بدون داده محرمانه نگه دارید.\n- مجوزها را در سرور بررسی کنید، نه صرفاً در رابط کاربری.\n- حالت بارگذاری و خطا را برای عملیات داده‌ای طراحی کنید.\n\n## جمع‌بندی\n\nهدف، سروری‌کردن همه‌چیز یا کلاینتی‌کردن همه‌چیز نیست. هدف این است که هر مسئولیت در محیطی اجرا شود که برای آن مناسب‌تر است. این انتخاب معمولاً هم امنیت و هم عملکرد و نگهداری پروژه را بهتر می‌کند.\n\n## برای مطالعه بیشتر\n\n- [مستندات Server و Client Components در Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components)\n- [راهنمای Server Components در React](https://react.dev/reference/rsc/server-components)\n",
  },
  {
    slug: "ssr-ssg-isr-csr-rendering-models",
    title: "SSR، SSG، ISR و CSR؛ کدام روش رندر برای هر صفحه مناسب است؟",
    titleEn: "SSR, SSG, ISR and CSR: Choosing the Right Rendering Strategy",
    excerpt:
      "چهار روش رایج رندر وب را با مثال یک فروشگاه و وبلاگ مقایسه می‌کنیم؛ از سرعت پاسخ تا تازگی داده، هزینه سرور و تجربه کاربر.",
    excerptEn:
      "Compare four common rendering strategies using a store and a blog, from response speed and data freshness to server cost and user experience.",
    category: "Web Development",
    level: "متوسط",
    date: "۷ آذر ۱۴۰۵",
    dateISO: "2026-11-28",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["SSR","SSG","ISR","CSR","Rendering"],
    content: "وقتی یک صفحه وب را باز می‌کنیم، HTML آن چگونه ساخته شده است؟ ممکن است از قبل آماده شده باشد، هنگام درخواست کاربر روی سرور تولید شود یا بخش بزرگی از آن در مرورگر شکل بگیرد. انتخاب روش رندر، روی سرعت، سئو، هزینه و تازگی داده اثر می‌گذارد.\n\n## چهار مدل اصلی\n\n**CSR یا Client-Side Rendering:** سرور معمولاً یک پوسته و فایل‌های JavaScript می‌فرستد و مرورگر بخش زیادی از رابط را می‌سازد. برای داشبوردهای تعاملی مناسب است، اما اگر اجرای اولیه به JavaScript زیادی وابسته باشد، صفحه دیرتر قابل استفاده می‌شود.\n\n**SSR یا Server-Side Rendering:** HTML برای هر درخواست یا در زمان اجرا روی سرور ساخته می‌شود. برای داده‌هایی که باید تازه باشند یا به درخواست کاربر وابسته‌اند مفید است.\n\n**SSG یا Static Site Generation:** خروجی صفحه هنگام Build تولید می‌شود. برای صفحات معرفی، مستندات و مقاله‌هایی که کم تغییر می‌کنند گزینه‌ای سریع و کم‌هزینه است.\n\n**ISR یا Incremental Static Regeneration:** صفحه یا داده استاتیک پس از مدت مشخص یا با درخواست برنامه‌نویس دوباره تولید می‌شود. این روش بین سرعت خروجی آماده و تازگی داده تعادل ایجاد می‌کند.\n\n## یک مثال واقعی\n\nبرای یک فروشگاه فرضی:\n\n| صفحه | انتخاب محتمل | دلیل |\n| --- | --- | --- |\n| درباره فروشگاه | SSG | محتوای کم‌تغییر |\n| فهرست محصولات | SSG یا ISR | قابل کش‌شدن و نیازمند تازگی دوره‌ای |\n| وضعیت سفارش کاربر | SSR یا درخواست خصوصی | وابسته به کاربر و لحظه |\n| فیلتر بازه قیمت | ترکیبی | داده اولیه آماده، تعامل در مرورگر |\n\nاین جدول قانون قطعی نیست. اندازه داده، سطح شخصی‌سازی و امکانات فریم‌ورک نیز مهم‌اند.\n\n## سؤال‌هایی که قبل از انتخاب باید بپرسیم\n\n۱. آیا همه کاربران باید دقیقاً یک محتوای یکسان ببینند؟\n۲. داده با چه سرعتی تغییر می‌کند؟\n۳. آیا صفحه برای موتور جست‌وجو باید HTML معنادار داشته باشد؟\n۴. آیا نمایش داده خصوصی در خروجی عمومی خطرناک است؟\n۵. هزینه محاسبه در هر درخواست چقدر خواهد بود؟\n\n## اشتباه رایج: انتخاب یک مدل برای کل سایت\n\nیک سایت می‌تواند صفحه مقاله استاتیک، صفحه محصول با بازاعتبارسنجی و داشبورد شخصی را پویا رندر کند. تصمیم درست در سطح هر مسیر یا حتی هر بخش از صفحه گرفته می‌شود.\n\n## جمع‌بندی\n\nرندرینگ یک انتخاب معماری است، نه مسابقه‌ای برای استفاده از جدیدترین اصطلاح. روشی را انتخاب کنید که با نیاز واقعی داده و تجربه کاربر سازگار باشد؛ سپس آن را با اندازه‌گیری زمان پاسخ و رفتار واقعی صفحه ارزیابی کنید.\n\n## برای مطالعه بیشتر\n\n- [مستندات رندر و کامپوننت‌های Next.js](https://nextjs.org/docs/app)\n- [راهنمای Server Components در React](https://react.dev/reference/rsc/server-components)\n",
  },
  {
    slug: "nextjs-cache-invalidation-guide",
    title: "کش در Next.js؛ چرا به‌روزرسانی داده گاهی به کاربر نشان داده نمی‌شود؟",
    titleEn: "Caching in Next.js: Why Fresh Data Sometimes Does Not Reach the User",
    excerpt:
      "فرق کش درخواست، داده و صفحه چیست؟ با الگوی بازاعتبارسنجی زمان‌محور و رویدادمحور، کش مفید بسازیم بدون اینکه اطلاعات قدیمی به کاربر نشان دهیم.",
    excerptEn:
      "Understand request, data and page caching, then use time-based and event-driven revalidation without serving stale information.",
    category: "Performance",
    level: "متوسط تا پیشرفته",
    date: "۴ آذر ۱۴۰۵",
    dateISO: "2026-11-25",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Next.js","Caching","Revalidation","Performance","Data Fetching"],
    content: "کش یکی از بهترین ابزارها برای کاهش زمان پاسخ و هزینه پردازش است؛ اما وقتی محصول تغییر می‌کند و کاربر هنوز مقدار قبلی را می‌بیند، همان کش به مشکل تبدیل می‌شود. مسئله اصلی فقط «کش روشن باشد یا خاموش؟» نیست، بلکه این است که بدانیم چه چیزی، برای چه مدت و با چه روشی تازه می‌شود.\n\n## اول مشخص کنیم چه چیزی را کش می‌کنیم\n\nدر یک برنامه ممکن است چند لایه مستقل وجود داشته باشد: نتیجه درخواست داده، خروجی رندر یک صفحه، پاسخ CDN و حتی کش مرورگر. پاک‌شدن یک لایه لزوماً به معنی پاک‌شدن همه لایه‌ها نیست.\n\nمثلاً تغییر عنوان محصول در پایگاه داده، به‌تنهایی تضمین نمی‌کند که خروجی صفحه‌ای که از قبل تولید شده نیز همان لحظه تغییر کند.\n\n## دو الگوی بازاعتبارسنجی\n\n**زمان‌محور:** داده بعد از یک بازه مشخص دوباره تازه می‌شود. برای محتواهایی مناسب است که تغییرشان فوری و حیاتی نیست؛ مثل فهرست مقاله‌ها.\n\n**رویدادمحور:** پس از یک تغییر مشخص، مسیر یا برچسب مرتبط بی‌اعتبار می‌شود. برای پنل مدیریتی و محصولاتی که مدیر همان لحظه ویرایش می‌کند مناسب‌تر است.\n\nالگوی ساده:\n\n~~~text\nمدیر محصول را ویرایش می‌کند\n          ↓\nثبت تغییر در پایگاه داده\n          ↓\nبی‌اعتبارسازی کش همان محصول\n          ↓\nدرخواست بعدی داده تازه می‌گیرد\n~~~\n\nدر Next.js ابزارهایی مانند revalidatePath و revalidateTag برای سناریوهای بازاعتبارسنجی وجود دارند؛ شیوه دقیق استفاده را باید با مدل کش نسخه و تنظیمات پروژه هماهنگ کرد.\n\n## کش شخصی‌سازی‌شده خطر بیشتری دارد\n\nاگر پاسخ شامل نام، سفارش یا اطلاعات حساب کاربر است، کلید کش باید هویت و محدوده مجاز را درست لحاظ کند. کش‌کردن پاسخ خصوصی در یک لایه عمومی می‌تواند باعث افشای داده بین کاربران شود. هرگز تنها به پنهان‌بودن یک URL تکیه نکنید.\n\n## چک‌لیست طراحی کش\n\n- منبع اصلی حقیقت را مشخص کنید؛ معمولاً پایگاه داده یا سرویس اصلی.\n- برای هر نوع داده، زمان ماندگاری منطقی تعریف کنید.\n- پس از عملیات نوشتن، داده مرتبط را تازه کنید.\n- داده عمومی و خصوصی را از هم جدا کنید.\n- رفتار کش را در محیط توسعه و Production جداگانه آزمایش کنید.\n- امکان مشاهده زمان آخرین به‌روزرسانی را برای عیب‌یابی در نظر بگیرید.\n\n## جمع‌بندی\n\nکش خوب فقط سرعت را بالا نمی‌برد؛ باید در زمان مناسب داده درست را هم تحویل دهد. قبل از اضافه‌کردن یک لایه کش جدید، مسیر کامل داده را رسم کنید و دقیقاً مشخص کنید چه رویدادی باعث تازه‌شدن هر لایه خواهد شد.\n\n## برای مطالعه بیشتر\n\n- [مستندات بازاعتبارسنجی Next.js](https://nextjs.org/docs/app/getting-started/revalidating)\n- [راهنمای Cache Components در Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)\n",
  },
  {
    slug: "react-hydration-mismatch-explained",
    title: "Hydration در React چیست و چرا خطای ناسازگاری سرور و مرورگر رخ می‌دهد؟",
    titleEn: "What Is Hydration in React and Why Do Server–Browser Mismatches Happen?",
    excerpt:
      "از HTML اولیه تا فعال‌شدن تعامل‌ها؛ علت‌های رایج Hydration Mismatch و روش پیدا کردن اختلاف‌های زمان، تصادفی‌بودن و داده مرورگر.",
    excerptEn:
      "From initial HTML to interactive UI, learn common causes of hydration mismatches and how to debug time, randomness and browser-dependent output.",
    category: "Frontend",
    level: "متوسط",
    date: "۱ آذر ۱۴۰۵",
    dateISO: "2026-11-22",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["React","Hydration","SSR","Debugging","Frontend"],
    content: "در رندر سمت سرور، کاربر می‌تواند پیش از اجرای کامل JavaScript یک HTML اولیه دریافت کند. React سپس در مرورگر به این خروجی متصل می‌شود تا رویدادها و رفتار تعاملی فعال شوند. به این مرحله Hydration گفته می‌شود.\n\n## خطای Hydration از کجا می‌آید؟\n\nReact انتظار دارد ساختار اولیه‌ای که در مرورگر می‌بیند با HTML ساخته‌شده روی سرور سازگار باشد. اگر خروجی دو محیط متفاوت باشد، ممکن است هشدار یا خطای Hydration رخ دهد.\n\nنمونه‌های رایج:\n- نمایش ساعت محلی در سرور و مرورگر با منطقه زمانی متفاوت.\n- استفاده از مقدار تصادفی هنگام رندر.\n- خواندن localStorage پیش از آماده‌شدن مرورگر.\n- تفاوت شرطی در HTML با توجه به اندازه صفحه یا وضعیت دستگاه.\n- HTML نامعتبر؛ مثلاً قرارگرفتن یک عنصر بلوکی داخل عنصری که چنین فرزندی را نمی‌پذیرد.\n\n## مثال مشکل‌دار\n\n~~~tsx\nexport default function Clock() {\n  return <p>{new Date().toLocaleTimeString()}</p>;\n}\n~~~\n\nممکن است سرور در یک ثانیه و مرورگر در ثانیه بعد مقدار دیگری تولید کند. راه‌حل به هدف محصول بستگی دارد: زمان را از سرور به‌عنوان داده ثابت ارسال کنیم، یا پس از Hydration آن را در مرورگر به‌روزرسانی کنیم.\n\n## روش عیب‌یابی\n\n۱. دقیقاً همان صفحه و همان داده‌ای را که خطا می‌دهد بازتولید کنید.\n۲. متن هشدار را بخوانید؛ React معمولاً عنصر ناسازگار را مشخص می‌کند.\n۳. مقادیر تاریخ، زبان، تصادفی‌بودن و داده وابسته به مرورگر را بررسی کنید.\n۴. خروجی HTML اولیه را با DOM بعد از اجرا مقایسه کنید.\n۵. فقط در صورت نیاز واقعی، بخش وابسته به مرورگر را به Client Component منتقل کنید.\n\nخاموش‌کردن هشدار یا استفاده عجولانه از suppressHydrationWarning راه‌حل عمومی نیست؛ این کار ممکن است علت واقعی اختلاف را پنهان کند.\n\n## یک اصل کاربردی\n\nاگر مقدار باید بین سرور و مرورگر یکسان باشد، آن را یک‌بار تولید کنید و به هر دو محیط همان مقدار را بدهید. اگر مقدار واقعاً به مرورگر وابسته است، نمایش اولیه‌ای پایدار طراحی کنید و تغییر را بعد از آماده‌شدن رابط انجام دهید.\n\n## جمع‌بندی\n\nHydration خطایی عجیب و تصادفی نیست؛ نشانه آن است که دو محیط درباره خروجی اولیه توافق ندارند. با پایدارکردن داده و مرزبندی درست کد مرورگر، بیشتر این خطاها قابل پیشگیری‌اند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای hydrateRoot در React](https://react.dev/reference/react-dom/client/hydrateRoot)\n- [خطاهای Hydration در Next.js](https://nextjs.org/docs/messages/react-hydration-error)\n",
  },
  {
    slug: "api-input-validation-schema-first",
    title: "اعتبارسنجی ورودی API؛ چرا TypeScript به‌تنهایی کافی نیست؟",
    titleEn: "API Input Validation: Why TypeScript Alone Is Not Enough",
    excerpt:
      "تفاوت نوع داده در زمان توسعه با اعتبارسنجی واقعی در زمان اجرا؛ طراحی Schema، پیام خطای روشن و جلوگیری از اعتماد بی‌جا به ورودی کاربر.",
    excerptEn:
      "The difference between compile-time types and runtime validation, with schemas, useful error messages and safer handling of untrusted input.",
    category: "Backend",
    level: "متوسط",
    date: "۲۸ آبان ۱۴۰۵",
    dateISO: "2026-11-19",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["API","TypeScript","Validation","Backend","Security"],
    content: "در TypeScript می‌توانیم مشخص کنیم یک تابع چه نوع داده‌ای می‌پذیرد؛ اما درخواست HTTP از بیرون برنامه می‌آید و ممکن است هر چیزی در بدنه خود داشته باشد. TypeScript هنگام اجرای برنامه، داده ورودی را به‌صورت خودکار بررسی نمی‌کند.\n\n## نوع داده با اعتبارسنجی فرق دارد\n\nاین تعریف فقط برای کد داخلی مفید است:\n\n~~~ts\ntype CreateUserInput = {\n  name: string;\n  age: number;\n};\n~~~\n\nاما اگر کاربر JSON زیر را ارسال کند، صرفاً نوشتن Type در TypeScript مانع ورود آن نمی‌شود:\n\n~~~json\n{ \"name\": [\"not\", \"a\", \"string\"], \"age\": -500 }\n~~~\n\nبرای همین به اعتبارسنجی زمان اجرا نیاز داریم.\n\n## اعتبارسنجی چند مرحله دارد\n\n۱. **شکل داده:** فیلدهای لازم وجود دارند؟ نوع هر فیلد درست است؟\n۲. **محدوده:** طول نام، مقدار عددی و تعداد آیتم‌ها محدود شده‌اند؟\n۳. **معنا:** آیا تاریخ پایان بعد از تاریخ شروع است؟\n۴. **مجوز:** آیا این کاربر اجازه تغییر این منبع را دارد؟\n\nاعتبارسنجی موفق به معنی مجازبودن عملیات نیست. مجوز باید جداگانه کنترل شود.\n\n## نمونه Schema\n\n~~~ts\nimport { z } from \"zod\";\n\nconst createUserSchema = z.object({\n  name: z.string().trim().min(2).max(80),\n  age: z.number().int().min(13).max(120),\n});\n\nconst result = createUserSchema.safeParse(requestBody);\n\nif (!result.success) {\n  return Response.json(\n    { error: \"ورودی نامعتبر است\", details: result.error.flatten() },\n    { status: 400 }\n  );\n}\n~~~\n\nدر یک محصول واقعی، جزئیات خطا را طوری نمایش دهید که برای کاربر قابل فهم باشد و اطلاعات داخلی سیستم را افشا نکند.\n\n## همه ورودی‌ها را بررسی کنید\n\nاعتبارسنجی فقط برای Body نیست. Query String، پارامتر مسیر، Header، فایل آپلودشده و داده برگشتی سرویس‌های بیرونی نیز باید بررسی شوند.\n\n## چک‌لیست\n\n- داده ورودی را پیش از استفاده بررسی کنید.\n- فیلدهای ناشناخته را طبق سیاست API رد یا کنترل کنید.\n- محدودیت اندازه متن و فایل را اعمال کنید.\n- خطاهای اعتبارسنجی را با پاسخ یکدست برگردانید.\n- منطق مجوز را مستقل از Schema نگه دارید.\n- داده معتبر را نیز هنگام ذخیره‌سازی و نمایش به‌درستی مدیریت کنید.\n\n## جمع‌بندی\n\nTypeScript به توسعه‌دهنده کمک می‌کند اشتباهات کدنویسی را زودتر ببیند؛ Schema در زمان اجرا از مرز ورود داده محافظت می‌کند. هر دو لازم‌اند، اما هیچ‌کدام جای کنترل مجوز و قواعد کسب‌وکار را نمی‌گیرند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای اعتبارسنجی Zod](https://zod.dev/)\n- [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)\n",
  },
  {
    slug: "cursor-vs-offset-pagination",
    title: "Pagination حرفه‌ای؛ چه زمانی Offset و چه زمانی Cursor مناسب‌تر است؟",
    titleEn: "Professional Pagination: When to Use Offset vs. Cursor",
    excerpt:
      "صفحه‌بندی فقط تقسیم نتایج به چند صفحه نیست؛ پایداری مرتب‌سازی، رکوردهای جدید، Queryهای سنگین و تجربه کاربر را بررسی می‌کنیم.",
    excerptEn:
      "Pagination is more than splitting results into pages. Explore stable ordering, new records, expensive queries and user experience.",
    category: "Database",
    level: "متوسط تا پیشرفته",
    date: "۲۵ آبان ۱۴۰۵",
    dateISO: "2026-11-16",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Pagination","SQL","API Design","Database","Performance"],
    content: "وقتی تعداد رکوردها زیاد می‌شود، ارسال همه آن‌ها در یک پاسخ هم پرهزینه است و هم برای کاربر مفید نیست. Pagination کمک می‌کند داده در بخش‌های کوچک دریافت شود؛ اما انتخاب روش آن روی پایداری نتایج و سرعت Query اثر دارد.\n\n## Offset Pagination\n\nدر این روش، تعداد رکوردهایی که باید رد شوند و تعداد رکوردهای موردنیاز مشخص می‌شود.\n\n~~~sql\nSELECT id, title, created_at\nFROM posts\nORDER BY created_at DESC, id DESC\nLIMIT 20 OFFSET 40;\n~~~\n\nمزیت آن سادگی و امکان رفتن مستقیم به صفحه مشخص است. اما هرچه Offset بزرگ‌تر شود، پایگاه داده ممکن است مجبور شود ردیف‌های زیادی را اسکن یا رد کند. همچنین با اضافه‌شدن رکورد جدید، محتوای صفحات بعدی ممکن است جابه‌جا شود.\n\n## Cursor Pagination\n\nدر این روش، پاسخ به آخرین رکورد صفحه قبل اشاره می‌کند. مرتب‌سازی باید پایدار و دارای ترتیب قطعی باشد.\n\n~~~sql\nSELECT id, title, created_at\nFROM posts\nWHERE (created_at, id) < ($1, $2)\nORDER BY created_at DESC, id DESC\nLIMIT 20;\n~~~\n\nترکیب زمان و شناسه کمک می‌کند وقتی چند رکورد زمان یکسان دارند، ترتیب مشخص بماند. Cursor معمولاً برای Feed، تاریخچه سفارش و داده‌هایی که پیوسته به آن‌ها رکورد اضافه می‌شود مناسب است.\n\n## کدام را انتخاب کنیم؟\n\n| نیاز | گزینه مناسب‌تر |\n| --- | --- |\n| جدول مدیریتی با صفحه شماره‌دار | Offset |\n| Feed و اسکرول پیوسته | Cursor |\n| پرش مستقیم به صفحه ۲۰۰ | Offset |\n| داده پرتغییر و تعداد زیاد | Cursor |\n| API ساده و داده کم | هر دو، بر اساس نیاز |\n\n## نکات طراحی API\n\nپاسخ می‌تواند شامل items، nextCursor و hasMore باشد. Cursor را نباید به‌عنوان مجوز دسترسی تلقی کرد؛ کاربر همچنان باید مجوز دیدن رکوردها را داشته باشد. همچنین مقدار limit باید سقف مشخص داشته باشد تا درخواست یک صفحه بسیار بزرگ منابع سرور را مصرف نکند.\n\n## جمع‌بندی\n\nOffset برای بسیاری از جدول‌های ساده کافی است. Cursor در Feedها و مجموعه‌های پرتغییر معمولاً رفتار پایدارتری دارد. قبل از انتخاب، مرتب‌سازی، شاخص پایگاه داده و نوع تجربه کاربر را با هم بررسی کنید.\n\n## برای مطالعه بیشتر\n\n- [مستندات PostgreSQL: LIMIT و OFFSET](https://www.postgresql.org/docs/current/queries-limit.html)\n- [راهنمای صفحه‌بندی Relay GraphQL](https://relay.dev/graphql/connections.htm)\n",
  },
  {
    slug: "database-transactions-acid-practical",
    title: "Transaction و اصول ACID؛ چطور چند تغییر را به یک عملیات مطمئن تبدیل کنیم؟",
    titleEn: "Database Transactions and ACID: Making Multiple Changes Reliable",
    excerpt:
      "با مثال انتقال اعتبار و ثبت سفارش می‌بینیم چرا چند Query مرتبط باید با هم موفق یا ناموفق شوند و Isolation چه نقشی دارد.",
    excerptEn:
      "Using a wallet transfer and order creation, learn why related queries must succeed or fail together and how isolation levels matter.",
    category: "Database",
    level: "متوسط تا پیشرفته",
    date: "۲۲ آبان ۱۴۰۵",
    dateISO: "2026-11-13",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Database","SQL","Transactions","ACID","PostgreSQL"],
    content: "فرض کنید یک کاربر سفارشی ثبت می‌کند. سیستم باید سفارش را بسازد، موجودی کالا را کاهش دهد و پرداخت را ثبت کند. اگر مرحله دوم موفق نشود اما مرحله اول در پایگاه داده باقی بماند، وضعیت داده با واقعیت کسب‌وکار هماهنگ نخواهد بود.\n\nTransaction برای همین موقعیت‌هاست: مجموعه‌ای از عملیات مرتبط را به‌عنوان یک واحد منطقی اجرا می‌کند.\n\n## چهار ویژگی ACID\n\n- **Atomicity:** همه عملیات با هم ثبت می‌شوند یا در صورت شکست، تغییرات انجام‌شده برگردانده می‌شوند.\n- **Consistency:** قواعد و محدودیت‌های داده باید قبل و بعد از تراکنش برقرار باشند.\n- **Isolation:** تراکنش‌های هم‌زمان نباید نتیجه‌ای ناسازگار ایجاد کنند.\n- **Durability:** پس از تأیید Commit، تغییر ثبت‌شده باید پایدار بماند.\n\n## یک مثال ساده\n\n~~~sql\nBEGIN;\n\nUPDATE wallets\nSET balance = balance - 100\nWHERE id = 1 AND balance >= 100;\n\nUPDATE wallets\nSET balance = balance + 100\nWHERE id = 2;\n\nCOMMIT;\n~~~\n\nاین مثال برای توضیح مفهوم است؛ در پروژه واقعی باید بررسی کنیم UPDATE اول دقیقاً یک ردیف را تغییر داده باشد. اگر موجودی کافی نباشد یا هر مرحله شکست بخورد، تراکنش باید Rollback شود. همچنین عملیات باید در برابر اجرای هم‌زمان دو درخواست طراحی شود.\n\n## Isolation چرا مهم است؟\n\nوقتی چند کاربر یا پردازش هم‌زمان داده را می‌خوانند و تغییر می‌دهند، سطح Isolation تعیین می‌کند هر تراکنش چه تصویری از داده‌های دیگر می‌بیند. در PostgreSQL سطوحی مانند Read Committed، Repeatable Read و Serializable وجود دارند. سطح قوی‌تر می‌تواند برخی ناهماهنگی‌ها را پیشگیری کند، اما ممکن است باعث شود تراکنش با خطای Serialization دوباره اجرا شود.\n\n## قواعد عملی\n\n۱. تراکنش را کوتاه نگه دارید.\n۲. در زمان انتظار شبکه یا سرویس خارجی، تراکنش پایگاه داده را باز نگه ندارید.\n۳. نتیجه همه عملیات حساس را بررسی کنید.\n۴. برای اجرای مجدد امن، از منطق Idempotent استفاده کنید.\n۵. خطاهای تعارض و Serialization را با سیاست Retry محدود مدیریت کنید.\n\n## جمع‌بندی\n\nTransaction یک ابزار تزئینی برای مرتب‌کردن چند Query نیست؛ مرز حفظ سازگاری داده است. هر جا چند تغییر باید با هم معنا داشته باشند، باید درباره تراکنش، محدودیت‌ها و رفتار هم‌زمانی تصمیم آگاهانه بگیریم.\n\n## برای مطالعه بیشتر\n\n- [مستندات PostgreSQL درباره Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)\n- [راهنمای SET TRANSACTION در PostgreSQL](https://www.postgresql.org/docs/current/sql-set-transaction.html)\n",
  },
  {
    slug: "postgresql-explain-query-plans",
    title: "خواندن EXPLAIN در PostgreSQL؛ قبل از افزودن Index، Query را بفهمیم",
    titleEn: "Reading EXPLAIN in PostgreSQL: Understand the Query Before Adding an Index",
    excerpt:
      "از Sequential Scan تا Index Scan و تخمین ردیف‌ها؛ یک روش مرحله‌ای برای تحلیل Query Plan و تشخیص گلوگاه واقعی پایگاه داده.",
    excerptEn:
      "From sequential and index scans to row estimates, follow a practical method for reading query plans and finding real database bottlenecks.",
    category: "Database Performance",
    level: "پیشرفته",
    date: "۱۹ آبان ۱۴۰۵",
    dateISO: "2026-11-10",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["PostgreSQL","EXPLAIN","SQL","Index","Query Optimization"],
    content: "وقتی یک Query کند است، اولین واکنش بعضی توسعه‌دهنده‌ها افزودن Index است. اما Index جدید ممکن است هیچ کمکی نکند یا حتی عملیات نوشتن را پرهزینه‌تر کند. قبل از تغییر ساختار پایگاه داده، باید بفهمیم موتور پایگاه داده Query را چگونه اجرا می‌کند.\n\n## EXPLAIN چه چیزی نشان می‌دهد؟\n\nEXPLAIN برنامه اجرای Query را نمایش می‌دهد: چه جدولی خوانده می‌شود، چه نوع Scan انجام می‌شود، ترتیب Joinها چیست و تخمین تعداد ردیف‌ها چقدر است.\n\n~~~sql\nEXPLAIN\nSELECT id, title\nFROM posts\nWHERE status = 'published'\nORDER BY created_at DESC\nLIMIT 20;\n~~~\n\nبرای دیدن زمان واقعی اجرا می‌توان از EXPLAIN ANALYZE استفاده کرد. این دستور Query را واقعاً اجرا می‌کند؛ بنابراین برای دستورهای تغییردهنده داده باید با احتیاط و در محیط کنترل‌شده استفاده شود.\n\n## چند مفهوم مهم\n\n**Seq Scan:** پایگاه داده ردیف‌های جدول را به‌ترتیب بررسی می‌کند. این همیشه بد نیست؛ برای جدول کوچک یا وقتی بخش بزرگی از داده لازم است، ممکن است بهترین انتخاب باشد.\n\n**Index Scan:** از ساختار Index برای یافتن ردیف‌ها کمک می‌گیرد. مفیدبودن آن به انتخاب‌پذیری شرط و هزینه دسترسی به ردیف‌ها بستگی دارد.\n\n**Rows Estimate:** تعداد تخمینی ردیف‌ها را با تعداد واقعی مقایسه کنید. اختلاف زیاد می‌تواند نشانه آمار قدیمی یا توزیع داده‌ای باشد که تخمین آن دشوار است.\n\n**Actual Time:** زمان واقعی اجرا را در کنار تعداد Loopها ببینید؛ یک عملیات کوچک که هزاران بار اجرا می‌شود می‌تواند گلوگاه اصلی باشد.\n\n## روند بررسی\n\n۱. Query واقعی را با داده‌ای نزدیک به Production اجرا کنید.\n۲. Plan را بدون تغییر Index ذخیره کنید.\n۳. فیلترها، Joinها و Sortهای پرهزینه را شناسایی کنید.\n۴. آمار جدول و تعداد ردیف‌های واقعی را بررسی کنید.\n۵. فقط یک تغییر انجام دهید و دوباره اندازه‌گیری کنید.\n\n## یک هشدار\n\nPlan یک Query در محیط توسعه لزوماً نماینده Production نیست. حجم داده، آمار، حافظه، نسخه PostgreSQL و بار هم‌زمان می‌توانند نتیجه را تغییر دهند.\n\n## جمع‌بندی\n\nبهینه‌سازی پایگاه داده از حدس شروع نمی‌شود؛ از اندازه‌گیری شروع می‌شود. EXPLAIN کمک می‌کند به‌جای افزودن Indexهای تصادفی، علت واقعی هزینه Query را پیدا کنیم.\n\n## برای مطالعه بیشتر\n\n- [مستندات EXPLAIN در PostgreSQL](https://www.postgresql.org/docs/current/using-explain.html)\n- [مستندات Index در PostgreSQL](https://www.postgresql.org/docs/current/indexes.html)\n",
  },
  {
    slug: "n-plus-one-query-problem",
    title: "مشکل N+1 Query چیست و چطور تعداد درخواست‌های پایگاه داده را کاهش دهیم؟",
    titleEn: "What Is the N+1 Query Problem and How Can You Reduce Database Round Trips?",
    excerpt:
      "یک صفحه ساده فهرست کاربران چگونه ناخواسته صدها Query می‌سازد؟ الگوی N+1، راهکارهای Join و Batch و هزینه بیش‌ازحد Fetching را بررسی می‌کنیم.",
    excerptEn:
      "See how a simple user list can trigger hundreds of queries, then compare joins, batching and careful data fetching.",
    category: "Database Performance",
    level: "متوسط تا پیشرفته",
    date: "۱۶ آبان ۱۴۰۵",
    dateISO: "2026-11-07",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Database","ORM","N+1","Prisma","Performance"],
    content: "گاهی یک صفحه در محیط توسعه سریع است اما با افزایش تعداد رکوردها کند می‌شود. یکی از علت‌های رایج، مشکل N+1 است: برنامه ابتدا یک Query برای دریافت فهرست اصلی اجرا می‌کند و سپس برای هر ردیف، یک Query دیگر برای داده وابسته می‌فرستد.\n\n## نمونه مشکل\n\nفرض کنید ۵۰ سفارش دریافت می‌کنیم و برای هر سفارش نام مشتری را جداگانه می‌خوانیم:\n\n~~~ts\nconst orders = await db.order.findMany();\n\nfor (const order of orders) {\n  order.customer = await db.customer.findUnique({\n    where: { id: order.customerId }\n  });\n}\n~~~\n\nدر ظاهر کد ساده است؛ اما تعداد Queryها ممکن است ۱ + ۵۰ باشد. با ۵۰۰ سفارش، رفت‌وبرگشت‌های شبکه و پایگاه داده زیاد می‌شوند.\n\n## راهکارها\n\n**Join یا Include:** داده‌های مرتبط را در یک Query یا تعداد محدودی Query دریافت کنید. ORMها معمولاً گزینه‌هایی مانند include یا select دارند.\n\n**Batching:** شناسه‌های موردنیاز را جمع کنید و اطلاعات مرتبط را یک‌جا بگیرید.\n\n**DataLoader Pattern:** درخواست‌های مشابه را در یک بازه کوتاه گروه‌بندی می‌کند؛ در GraphQL و لایه‌های داده‌ای کاربرد دارد.\n\n**انتخاب فیلدهای ضروری:** اگر فقط نام و شناسه مشتری لازم است، تمام پروفایل را دریافت نکنید.\n\n## آیا یک Query بزرگ همیشه بهتر است؟\n\nخیر. Joinهای بسیار بزرگ می‌توانند داده تکراری زیادی تولید کنند و حافظه را مصرف کنند. بهتر است تعداد Queryها، حجم خروجی و زمان کلی اندازه‌گیری شوند. گاهی دو Query کوچک با ساختار روشن بهتر از یک Query پیچیده است.\n\n## چطور تشخیص دهیم؟\n\n- Queryهای اجراشده در یک درخواست وب را ثبت کنید.\n- تعداد Queryها را با تعداد رکوردهای خروجی مقایسه کنید.\n- مسیرهایی را که برای هر آیتم درخواست جدا می‌فرستند بررسی کنید.\n- با داده آزمایشی بزرگ‌تر دوباره اندازه‌گیری کنید.\n\n## جمع‌بندی\n\nمشکل N+1 معمولاً از ناآگاهی درباره رفتار ORM یا جای‌گذاری Query در حلقه‌ها می‌آید. راه‌حل حرفه‌ای، حذف کورکورانه Queryها نیست؛ طراحی یک الگوی دریافت داده متناسب با صفحه و اندازه‌گیری هزینه واقعی آن است.\n\n## برای مطالعه بیشتر\n\n- [مستندات Relation Queries در Prisma](https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries)\n- [راهنمای EXPLAIN در PostgreSQL](https://www.postgresql.org/docs/current/using-explain.html)\n",
  },
  {
    slug: "serverless-database-connection-pooling",
    title: "Connection Pooling در معماری Serverless؛ چرا تعداد اتصال‌های دیتابیس مهم است؟",
    titleEn: "Database Connection Pooling in Serverless Architectures",
    excerpt:
      "هر درخواست Serverless اگر اتصال تازه بسازد، چه اتفاقی می‌افتد؟ مفهوم Pool، اتصال محدود، Pooler و تنظیم مناسب برای برنامه‌های پرترافیک.",
    excerptEn:
      "Learn why creating a new database connection per serverless request is risky, and how pools and poolers help manage concurrency.",
    category: "Backend",
    level: "متوسط تا پیشرفته",
    date: "۱۳ آبان ۱۴۰۵",
    dateISO: "2026-11-04",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Serverless","PostgreSQL","Connection Pool","Prisma","Backend"],
    content: "در یک برنامه سنتی ممکن است یک فرایند سرور برای مدت طولانی فعال بماند و اتصال‌های پایگاه داده را دوباره استفاده کند. در محیط Serverless، تعداد نمونه‌های اجرا می‌تواند با تعداد درخواست‌ها تغییر کند. اگر هر نمونه اتصال‌های زیادی باز کند، پایگاه داده ممکن است با تعداد اتصال‌های بیش‌ازحد روبه‌رو شود.\n\n## Connection Pool چیست؟\n\nPool مجموعه‌ای از اتصال‌های قابل استفاده مجدد است. به‌جای ساختن اتصال جدید برای هر Query، برنامه یک اتصال آزاد از Pool می‌گیرد، Query را اجرا می‌کند و اتصال را پس می‌دهد.\n\n~~~text\nدرخواست‌ها\n   ↓\nبرنامه و ORM\n   ↓\nConnection Pool\n   ↓\nاتصال‌های محدود\n   ↓\nPostgreSQL\n~~~\n\n## چرا Serverless متفاوت است؟\n\nفرض کنید ۳۰ نمونه از تابع برنامه هم‌زمان اجرا شوند و هر نمونه Pool ده‌اتصالی داشته باشد. در بدترین حالت، ظرفیت اتصال موردنیاز می‌تواند به ۳۰۰ اتصال برسد؛ حتی اگر هر درخواست فقط یک Query ساده داشته باشد.\n\nاین مثال نشان می‌دهد تنظیم Pool باید با سقف اتصال پایگاه داده و تعداد نمونه‌های هم‌زمان هماهنگ شود.\n\n## چه کاری انجام دهیم؟\n\n- از Pool مناسب Runtime و ارائه‌دهنده پایگاه داده استفاده کنید.\n- اندازه Pool هر نمونه را کوچک و آگاهانه تنظیم کنید.\n- برای معماری‌های خاص، از Pooler سمت سرویس پایگاه داده استفاده کنید.\n- عمر Client را مطابق مدل اجرای پلتفرم مدیریت کنید.\n- Queryهای طولانی و تراکنش‌های باز را پیدا کنید.\n- محدودیت اتصال را در بار هم‌زمان آزمایش کنید.\n\n## یک نکته درباره Transaction\n\nهمه Poolerها در همه حالت‌ها رفتار یکسانی ندارند. بعضی قابلیت‌های وابسته به نشست یا Transaction ممکن است با نوع Pooling ناسازگار باشند. پیش از تغییر حالت Pooling، نیازهای ORM و برنامه را با مستندات سرویس بررسی کنید.\n\n## نشانه‌های مشکل\n\nخطای Too many connections، افزایش زمان انتظار برای اتصال، Timeoutهای متناوب و اختلاف عملکرد بین محیط محلی و Production می‌توانند نشانه باشند؛ البته هرکدام علت‌های دیگری هم دارند.\n\n## جمع‌بندی\n\nدر معماری Serverless، مقیاس‌پذیری فقط به تعداد درخواست‌هایی که برنامه می‌تواند بپذیرد محدود نیست. ظرفیت پایگاه داده نیز بخشی از سقف سیستم است. Pooling درست کمک می‌کند منابع مشترک به‌شکل کنترل‌شده استفاده شوند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای اتصال و Connection Pool در Prisma](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections)\n- [مستندات PostgreSQL درباره Connection Settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)\n",
  },
  {
    slug: "redis-cache-invalidation-patterns",
    title: "Redis برای Cache؛ چه چیزی را ذخیره کنیم و چه زمانی آن را حذف کنیم؟",
    titleEn: "Redis Caching: What to Store and When to Invalidate It",
    excerpt:
      "Cache Aside، TTL، کلیدگذاری و Cache Invalidation را با مثال پروفایل و کاتالوگ محصول می‌شناسیم؛ همراه با خطر داده کهنه و هجوم هم‌زمان درخواست‌ها.",
    excerptEn:
      "Explore cache-aside, TTLs, key design and invalidation with profile and product catalog examples, including stale data and cache stampedes.",
    category: "Performance",
    level: "متوسط تا پیشرفته",
    date: "۱۰ آبان ۱۴۰۵",
    dateISO: "2026-11-01",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Redis","Caching","Backend","Performance","Data"],
    content: "Redis به‌خاطر دسترسی سریع به داده‌های درون حافظه، در بسیاری از سیستم‌ها برای Cache استفاده می‌شود. اما ذخیره‌کردن داده در Redis بخش ساده ماجراست؛ بخش دشوارتر این است که بدانیم چه زمانی داده معتبر است و چه زمانی باید دوباره از منبع اصلی خوانده شود.\n\n## الگوی Cache Aside\n\nدر این الگو، برنامه ابتدا Cache را می‌خواند. اگر داده پیدا نشد، آن را از پایگاه داده اصلی می‌گیرد و سپس در Cache ذخیره می‌کند.\n\n~~~text\nدرخواست داده\n    ↓\nجست‌وجو در Redis\n    ↓\n  Cache Hit? ── بله → پاسخ\n    │\n   خیر\n    ↓\nخواندن از Database\n    ↓\nذخیره در Redis با TTL\n    ↓\nپاسخ\n~~~\n\n## TTL یا حذف با رویداد؟\n\nTTL تضمین می‌کند داده برای همیشه باقی نماند. برای داده‌هایی که تغییر فوری آن‌ها حیاتی نیست، ساده و کاربردی است. اما ممکن است کاربر تا پایان TTL مقدار قدیمی ببیند.\n\nدر حذف رویدادمحور، پس از تغییر محصول یا پروفایل، کلید مربوطه حذف یا به‌روزرسانی می‌شود. این روش تازگی بیشتری می‌دهد اما نیازمند هماهنگی بین عملیات نوشتن و Cache است.\n\n## کلید Cache را طراحی کنید\n\nنام کلید باید نوع داده و محدوده آن را مشخص کند؛ مثل:\n\n~~~text\nproduct:482\ncategory:phones:page:2\nuser:72:profile\n~~~\n\nبرای داده خصوصی، شناسه کاربر و مجوزها را در طراحی لحاظ کنید. Cache عمومی نباید پاسخ خصوصی یک کاربر را به دیگری تحویل دهد.\n\n## خطر Cache Stampede\n\nاگر یک کلید محبوب منقضی شود، ممکن است صدها درخواست هم‌زمان به پایگاه داده اصلی مراجعه کنند. روش‌هایی مانند قفل کوتاه‌مدت، تازه‌سازی در پس‌زمینه یا استفاده کنترل‌شده از مقدار قدیمی می‌توانند بار ناگهانی را کاهش دهند.\n\n## چه چیزی را Cache نکنیم؟\n\nداده‌هایی که بسیار سریع تغییر می‌کنند، به‌ندرت خوانده می‌شوند یا هزینه اشتباه‌بودن آن‌ها بالاست، ممکن است گزینه خوبی نباشند. قبل از افزودن Cache، نرخ خواندن، نرخ تغییر و هزینه Query را اندازه بگیرید.\n\n## جمع‌بندی\n\nCache باید یک کپی قابل بازسازی از داده باشد، نه تنها محل نگهداری حقیقت. طراحی کلید، TTL، سیاست Invalidating و رفتار هنگام قطع Redis به‌اندازه سرعت آن اهمیت دارند.\n\n## برای مطالعه بیشتر\n\n- [مستندات Redis درباره Client-Side Caching](https://redis.io/docs/latest/develop/clients/client-side-caching/)\n- [راهنمای توسعه Redis](https://redis.io/docs/latest/develop/)\n",
  },
  {
    slug: "background-jobs-queues-retries",
    title: "Background Job و Queue؛ چرا همه کارها نباید در درخواست کاربر انجام شوند؟",
    titleEn: "Background Jobs and Queues: Why Not Every Task Belongs in a User Request",
    excerpt:
      "ارسال ایمیل، پردازش تصویر و گزارش‌گیری را از مسیر پاسخ HTTP جدا کنیم؛ با صف، Worker، Retry و Dead Letter Queue آشنا می‌شویم.",
    excerptEn:
      "Move email, image processing and reporting out of the HTTP request path using queues, workers, retries and dead-letter handling.",
    category: "زیرساخت و انتشار",
    level: "متوسط تا پیشرفته",
    date: "۷ آبان ۱۴۰۵",
    dateISO: "2026-10-29",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Queue","Background Jobs","Worker","Backend","Reliability"],
    content: "وقتی کاربر روی دکمه ثبت سفارش کلیک می‌کند، انتظار دارد پاسخ سریع و قابل فهمی بگیرد. اگر سرور همان لحظه گزارش PDF بسازد، چند تصویر را پردازش کند و ایمیل‌های متعدد بفرستد، پاسخ ممکن است بسیار دیر آماده شود یا به‌خاطر Timeout شکست بخورد.\n\nBackground Job برای جداکردن کارهای زمان‌بر از مسیر اصلی درخواست استفاده می‌شود.\n\n## معماری ساده\n\n~~~text\nHTTP Request\n    ↓\nاعتبارسنجی و ثبت داده\n    ↓\nثبت Job در Queue\n    ↓\nپاسخ سریع به کاربر\n            ...\n         Worker\n            ↓\n       اجرای وظیفه\n            ↓\n       ثبت نتیجه\n~~~\n\nQueue فهرست کارهایی است که باید انجام شوند. Worker فرایندی است که وظیفه‌ها را از صف دریافت و اجرا می‌کند.\n\n## چه کارهایی مناسب‌اند؟\n\n- ارسال ایمیل تأیید\n- تولید گزارش\n- تغییر اندازه تصویر\n- همگام‌سازی داده با سرویس دیگر\n- پردازش فایل‌های بزرگ\n- پاک‌سازی داده‌های منقضی‌شده\n\nکارهایی که نتیجه آن‌ها برای ادامه فوری تعامل لازم است، نباید بدون طراحی مناسب به پس‌زمینه منتقل شوند.\n\n## Retry به‌تنهایی کافی نیست\n\nممکن است Worker هنگام پردازش قطع شود و همان Job دوباره اجرا شود. پس عملیات باید تا جای ممکن Idempotent باشد؛ یعنی اجرای دوباره، نتیجه نامطلوب یا تکراری نسازد.\n\nبرای Retry از تأخیر افزایشی استفاده کنید و تعداد تلاش‌ها را محدود کنید. Jobهایی که پس از چند تلاش شکست می‌خورند باید در مسیر بررسی جداگانه قرار بگیرند؛ این الگو را Dead Letter Queue می‌نامند.\n\n## وضعیت Job را به کاربر نشان دهید\n\nبرای عملیات طولانی، سه وضعیت ساده معمولاً مفید است: در انتظار، در حال پردازش و تکمیل‌شده. حالت شکست نیز باید پیام قابل فهم و امکان اقدام بعدی داشته باشد. کاربر نباید مجبور شود با چند بار کلیک، یک Job تکراری بسازد.\n\n## چک‌لیست\n\n- شناسه یکتای Job داشته باشید.\n- Retry و Timeout را محدود کنید.\n- شکست‌ها را ثبت و قابل مشاهده کنید.\n- عملیات را در برابر اجرای دوباره مقاوم کنید.\n- ظرفیت Worker را با نرخ ورود Job هماهنگ کنید.\n- برای Jobهای حساس، وضعیت و تاریخچه نگه دارید.\n\n## جمع‌بندی\n\nQueue راهی برای مدیریت کارهای زمان‌بر و کنترل فشار سیستم است؛ اما با آن مسئولیت‌های جدیدی مانند Retry، ترتیب اجرا، مشاهده‌پذیری و جلوگیری از اجرای تکراری نیز به وجود می‌آید.\n\n## برای مطالعه بیشتر\n\n- [راهنمای معماری صف در AWS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)\n- [راهنمای Background Tasks در FastAPI](https://fastapi.tiangolo.com/tutorial/background-tasks/)\n",
  },
  {
    slug: "webhooks-idempotency-reliable-events",
    title: "Webhook مطمئن طراحی کنیم؛ امضای درخواست، تکرار رویداد و Idempotency",
    titleEn: "Designing Reliable Webhooks: Signatures, Duplicate Events and Idempotency",
    excerpt:
      "چرا Webhook ممکن است چند بار برسد یا با تأخیر ارسال شود؟ یک الگوی امن برای دریافت، اعتبارسنجی، صف‌کردن و پردازش رویدادهای خارجی.",
    excerptEn:
      "Why webhook events can arrive late or more than once, and how to verify, queue and process them safely.",
    category: "Backend",
    level: "متوسط تا پیشرفته",
    date: "۴ آبان ۱۴۰۵",
    dateISO: "2026-10-26",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Webhook","API","Security","Idempotency","Backend"],
    content: "Webhook راهی است که یک سرویس خارجی هنگام رخداد مشخص، به آدرس برنامه ما درخواست HTTP می‌فرستد. مثلاً درگاه پرداخت پس از تغییر وضعیت تراکنش، رویدادی به سرور فروشگاه ارسال می‌کند.\n\nاما نباید فرض کنیم هر رویداد دقیقاً یک‌بار و به ترتیب می‌رسد. شبکه قطع می‌شود، پاسخ سرور به‌موقع نمی‌رسد و سرویس فرستنده ممکن است درخواست را دوباره ارسال کند.\n\n## چرخه دریافت رویداد\n\n~~~text\nسرویس خارجی\n    ↓\nPOST /api/webhooks/provider\n    ↓\nبررسی امضا و زمان\n    ↓\nذخیره شناسه رویداد\n    ↓\nقرار دادن در Queue\n    ↓\nپاسخ سریع 2xx\n    ...\nپردازش و به‌روزرسانی سیستم\n~~~\n\nبهتر است پردازش سنگین پس از ثبت پایدار رویداد انجام شود؛ پاسخ موفق را تنها وقتی بدهید که بتوانید تضمین کنید رویداد از دست نمی‌رود.\n\n## امضای درخواست را بررسی کنید\n\nاگر ارائه‌دهنده Webhook امضا یا HMAC ارائه می‌کند، امضا را طبق مستندات همان سرویس و با مقایسه امن بررسی کنید. داده‌ای که فقط از طریق اینترنت به Endpoint رسیده، قابل اعتماد نیست. همچنین Timestamp یا مکانیزم ضد Replay را طبق پروتکل در نظر بگیرید.\n\n## Idempotency؛ کلید جلوگیری از تکرار\n\nشناسه یکتای هر رویداد را در پایگاه داده ذخیره کنید. قبل از اجرای دوباره، بررسی کنید آیا قبلاً پردازش شده است یا نه. این بررسی و ثبت باید به‌صورت اتمیک انجام شود تا دو درخواست هم‌زمان هر دو فکر نکنند اولین پردازش هستند.\n\n## ترتیب رویدادها\n\nممکن است رویداد «سفارش ارسال شد» پیش از «پرداخت تأیید شد» به سیستم برسد. وضعیت‌ها را فقط بر اساس زمان دریافت تغییر ندهید. شناسه نسخه، زمان رخداد یا قواعد معتبر انتقال وضعیت را بررسی کنید.\n\n## چک‌لیست دریافت Webhook\n\n- فقط HTTPS و روش HTTP مستندشده را بپذیرید.\n- امضای منبع را بررسی کنید.\n- اندازه و ساختار Body را محدود کنید.\n- Event ID را برای Deduplication ذخیره کنید.\n- پردازش را از پاسخ HTTP جدا کنید.\n- خطا و تلاش مجدد را قابل مشاهده کنید.\n\n## جمع‌بندی\n\nWebhook یک پیام ساده نیست؛ بخشی از ارتباط بین دو سیستم مستقل است. طراحی مطمئن آن باید با فرض تأخیر، تکرار و شکست موقت انجام شود، نه با فرض شبکه‌ای کاملاً قابل اعتماد.\n\n## برای مطالعه بیشتر\n\n- [مستندات Stripe درباره Webhooks](https://docs.stripe.com/webhooks)\n- [راهنمای OWASP برای امنیت REST API](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)\n",
  },
  {
    slug: "api-rate-limiting-design",
    title: "Rate Limiting در API؛ چگونه از مصرف بی‌رویه منابع جلوگیری کنیم؟",
    titleEn: "API Rate Limiting: Preventing Excessive Resource Consumption",
    excerpt:
      "محدودیت درخواست بر اساس کاربر، IP و عملیات؛ تفاوت Fixed Window، Sliding Window و Token Bucket را با کاربرد واقعی بررسی می‌کنیم.",
    excerptEn:
      "Compare user-, IP- and operation-based limits, including fixed windows, sliding windows and token buckets.",
    category: "امنیت",
    level: "متوسط تا پیشرفته",
    date: "۱ آبان ۱۴۰۵",
    dateISO: "2026-10-23",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["API","Rate Limiting","Security","Backend","HTTP"],
    content: "هر API ظرفیت محدودی دارد. یک کاربر ممکن است ناخواسته یا عمدی در زمان کوتاه درخواست‌های بسیار زیادی ارسال کند و منابع سرور، پایگاه داده یا سرویس بیرونی را مصرف کند. Rate Limiting برای کنترل نرخ درخواست‌ها استفاده می‌شود.\n\n## محدودیت را بر چه اساسی اعمال کنیم؟\n\nبرای Endpoint عمومی، IP می‌تواند یک سیگنال اولیه باشد؛ اما IP همیشه معرف یک کاربر نیست. چند نفر ممکن است از یک شبکه استفاده کنند و یک کاربر نیز ممکن است IP متغیر داشته باشد.\n\nبرای عملیات احراز هویت‌شده، شناسه حساب یا کلید API می‌تواند دقیق‌تر باشد. برای عملیات پرهزینه، محدودیت اختصاصی هر Endpoint مفید است.\n\n## سه الگوریتم رایج\n\n**Fixed Window:** تعداد درخواست در یک بازه ثابت شمرده می‌شود. ساده است، اما مرز دو بازه می‌تواند Burst ایجاد کند.\n\n**Sliding Window:** بازه زمانی شناور را در نظر می‌گیرد و معمولاً رفتار هموار‌تری دارد.\n\n**Token Bucket:** با گذشت زمان Token تولید می‌شود و هر درخواست تعدادی Token مصرف می‌کند. امکان Burst محدود و کنترل میانگین نرخ را فراهم می‌کند.\n\n## پاسخ استاندارد\n\nوقتی محدودیت رد می‌شود، پاسخ HTTP 429 مناسب است. در صورت پشتیبانی، اطلاعاتی مانند زمان انتظار یا Retry-After را نیز ارسال کنید. پیام باید برای کاربر قابل فهم باشد و کلیدها یا جزئیات داخلی زیرساخت را افشا نکند.\n\n## محدودیت در چند نمونه سرور\n\nاگر برنامه چندین Instance داشته باشد، شمارنده محلی هر Instance تصویر کاملی از کل درخواست‌ها نمی‌دهد. برای محدودیت سراسری باید از ذخیره‌ساز مشترک یا مکانیزم هماهنگ‌شده استفاده کرد. در این حالت، دسترس‌پذیری Rate Limiter نیز باید در نظر گرفته شود.\n\n## نکات عملی\n\n- برای ورود و بازیابی حساب سیاست جداگانه تعریف کنید.\n- محدودیت را متناسب با نوع عملیات انتخاب کنید.\n- برای کاربران معتبر، سقف منصفانه‌تری در نظر بگیرید.\n- درخواست‌های ردشده را در حد لازم ثبت کنید.\n- هنگام اختلال سرویس محدودکننده، رفتار Fail Open یا Fail Closed را آگاهانه انتخاب کنید.\n\n## جمع‌بندی\n\nRate Limiting جایگزین احراز هویت و مجوز نیست؛ لایه‌ای برای محافظت از ظرفیت سرویس است. سیاست خوب باید هم از سوءاستفاده جلوگیری کند و هم کاربران واقعی را بی‌دلیل مسدود نکند.\n\n## برای مطالعه بیشتر\n\n- [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)\n- [راهنمای HTTP 429 در MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)\n",
  },
  {
    slug: "observability-logs-metrics-traces",
    title: "Observability چیست؟ با Log، Metric و Trace رفتار واقعی نرم‌افزار را ببینیم",
    titleEn: "What Is Observability? Understanding Software Through Logs, Metrics and Traces",
    excerpt:
      "وقتی کاربر می‌گوید سایت کند است، از کجا شروع کنیم؟ سه سیگنال اصلی مشاهده‌پذیری و ارتباط آن‌ها با عیب‌یابی سرویس‌های چندبخشی.",
    excerptEn:
      "When a user reports a slow website, where should you start? Learn the three core observability signals and how they help debug distributed systems.",
    category: "زیرساخت و انتشار",
    level: "متوسط تا پیشرفته",
    date: "۲۸ مهر ۱۴۰۵",
    dateISO: "2026-10-20",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Observability","Logging","Metrics","Tracing","DevOps"],
    content: "تا وقتی نرم‌افزار فقط روی لپ‌تاپ خودمان اجرا می‌شود، شاید بتوانیم خطا را با یک Print پیدا کنیم. اما وقتی کاربران واقعی، چند سرویس، صف، پایگاه داده و سرویس بیرونی وارد معماری می‌شوند، برای فهمیدن اتفاق‌ها به تصویر دقیق‌تری نیاز داریم. این مفهوم را Observability یا مشاهده‌پذیری می‌نامند.\n\n## سه سیگنال اصلی\n\n**Logs:** رویدادهایی که اتفاق افتاده‌اند را ثبت می‌کنند؛ مثل شکست ورود، خطای اتصال پایگاه داده یا پایان یک Job.\n\n**Metrics:** مقدارهای عددی در طول زمان هستند؛ مثل تعداد درخواست در ثانیه، نرخ خطا، زمان پاسخ صدک ۹۵ و مصرف حافظه.\n\n**Traces:** مسیر یک درخواست را میان چند سرویس نشان می‌دهند و مشخص می‌کنند زمان در کدام بخش مصرف شده است.\n\n## مثال یک درخواست کند\n\n~~~text\nBrowser\n  ↓\nAPI Gateway\n  ↓\nApplication\n  ├── Database\n  └── Payment Provider\n~~~\n\nاگر Trace نشان دهد بیشتر زمان در Payment Provider گذشته، به‌جای بهینه‌سازی اشتباه کد فرانت‌اند می‌توانیم Timeout، Retry یا نحوه ارتباط با سرویس پرداخت را بررسی کنیم.\n\n## Log خوب چه ویژگی دارد؟\n\nبهتر است Log ساخت‌یافته و دارای فیلدهای مشخص باشد: زمان، سطح، شناسه درخواست، نام سرویس و کد خطا. از ثبت رمز عبور، Token، اطلاعات پرداخت و داده شخصی غیرضروری خودداری کنید. Logها نیز باید دسترسی و مدت نگهداری مشخص داشته باشند.\n\n## چهار سیگنال سلامت سرویس\n\nLatency، Traffic، Errors و Saturation چهار شاخص مفید برای فهم وضعیت سرویس‌اند. بالا رفتن خطا، افزایش زمان پاسخ یا نزدیک‌شدن مصرف منابع به سقف ظرفیت باید قابل مشاهده باشد.\n\n## از کجا شروع کنیم؟\n\n۱. برای هر درخواست یک Correlation ID بسازید.\n۲. خطاها را با Context مفید ثبت کنید.\n۳. زمان پاسخ Endpointهای اصلی را اندازه بگیرید.\n۴. وابستگی‌های خارجی را در Trace جدا کنید.\n۵. برای شاخص‌های مهم آستانه و Alert معنادار تعریف کنید.\n\n## یک اشتباه رایج\n\nجمع‌آوری داده به‌تنهایی Observability نمی‌سازد. اگر هیچ‌کس نداند چه شاخصی مهم است، Alertها زیاد و بی‌فایده می‌شوند. ابتدا سؤال‌های عملیاتی را مشخص کنید: آیا کاربران می‌توانند وارد شوند؟ آیا ثبت سفارش موفق است؟ آیا صف در حال انباشته‌شدن است؟\n\n## جمع‌بندی\n\nObservability کمک می‌کند به‌جای حدس‌زدن، بر اساس شواهد عیب‌یابی کنیم. Log روایت اتفاق‌هاست، Metric روند سلامت را نشان می‌دهد و Trace مسیر یک عملیات را آشکار می‌کند.\n\n## برای مطالعه بیشتر\n\n- [مستندات OpenTelemetry](https://opentelemetry.io/docs/)\n- [راهنمای Google SRE درباره مانیتورینگ توزیع‌شده](https://sre.google/sre-book/monitoring-distributed-systems/)\n",
  },
  {
    slug: "api-error-contract-design",
    title: "طراحی قرارداد خطای API؛ کد وضعیت، ساختار پاسخ و پیام قابل فهم",
    titleEn: "Designing an API Error Contract: Status Codes, Response Shapes and Clear Messages",
    excerpt:
      "چطور خطاهای اعتبارسنجی، مجوز، نبود داده و خطای سرور را یکدست برگردانیم تا هم فرانت‌اند و هم توسعه‌دهنده بتوانند درست واکنش نشان دهند؟",
    excerptEn:
      "Create consistent responses for validation, authorization, missing resources and server failures so clients and developers can react correctly.",
    category: "Backend",
    level: "متوسط",
    date: "۲۵ مهر ۱۴۰۵",
    dateISO: "2026-10-17",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["API Design","HTTP","Error Handling","Backend","Developer Experience"],
    content: "یک API خوب فقط پاسخ موفق ندارد. باید وقتی ورودی اشتباه است، کاربر مجوز ندارد یا سرویس موقتاً از دسترس خارج شده نیز رفتاری قابل پیش‌بینی داشته باشد. اگر هر Endpoint خطا را با ساختار متفاوت برگرداند، فرانت‌اند پر از شرط‌های خاص و شکننده می‌شود.\n\n## کد وضعیت چه چیزی می‌گوید؟\n\n- 400: درخواست از نظر ساختار یا معنا قابل قبول نیست.\n- 401: احراز هویت معتبر ارائه نشده است.\n- 403: هویت مشخص است اما مجوز انجام عملیات وجود ندارد.\n- 404: منبع موردنظر پیدا نشده است.\n- 409: عملیات با وضعیت فعلی منبع تعارض دارد.\n- 422: در برخی قراردادها داده ساختاریافته است اما قواعد اعتبارسنجی را رد می‌کند.\n- 429: نرخ درخواست بیش از حد مجاز است.\n- 500: خطای غیرمنتظره در سمت سرور رخ داده است.\n\nانتخاب دقیق بین 400 و 422 یا سیاست 404 و 403 باید در قرارداد API یکسان باشد.\n\n## پاسخ خطای قابل پیش‌بینی\n\n~~~json\n{\n  \"error\": {\n    \"code\": \"VALIDATION_FAILED\",\n    \"message\": \"اطلاعات واردشده را بررسی کنید.\",\n    \"requestId\": \"req_123\",\n    \"fields\": {\n      \"email\": \"نشانی ایمیل معتبر نیست.\"\n    }\n  }\n}\n~~~\n\nکد خطا برای منطق برنامه مناسب است و message برای نمایش به کاربر. requestId نیز کمک می‌کند پشتیبانی یا توسعه‌دهنده همان درخواست را در Logها پیدا کند.\n\n## چه چیزی نباید برگردد؟\n\nStack Trace، مسیر فایل سرور، Query محرمانه، Secret و جزئیات داخلی زیرساخت نباید در پاسخ عمومی قرار گیرند. این اطلاعات در محیط کنترل‌شده و با دسترسی محدود ثبت می‌شوند.\n\n## قرارداد را مستند کنید\n\nیک API باید مشخص کند چه خطاهایی از هر Endpoint ممکن است، کدام فیلدها اجباری‌اند و آیا Client می‌تواند درخواست را دوباره ارسال کند. برای خطاهای موقت، سیاست Retry و برای خطاهای دائمی، اصلاح ورودی لازم است.\n\n## چک‌لیست\n\n- پاسخ موفق و خطا ساختار قابل پیش‌بینی دارند.\n- کد HTTP با معنای واقعی خطا سازگار است.\n- پیام کاربرپسند از کد ماشینی جدا شده است.\n- اطلاعات داخلی فاش نمی‌شود.\n- requestId برای ردیابی وجود دارد.\n- قرارداد API در تست‌ها بررسی می‌شود.\n\n## جمع‌بندی\n\nقرارداد خطا بخشی از طراحی API است. وقتی خطاها روشن و یکدست باشند، تجربه کاربر بهتر می‌شود و عیب‌یابی و نگهداری سیستم نیز ساده‌تر خواهد شد.\n\n## برای مطالعه بیشتر\n\n- [مستندات RFC 9457 درباره Problem Details](https://www.rfc-editor.org/rfc/rfc9457)\n- [مرجع وضعیت‌های HTTP در MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)\n",
  },
  {
    slug: "environment-variables-secrets-management",
    title: "Environment Variables و مدیریت Secret؛ تنظیمات را کجا نگه داریم؟",
    titleEn: "Environment Variables and Secret Management: Where Should Configuration Live?",
    excerpt:
      "چرا API Key نباید داخل کد یا فایل عمومی باشد؟ فرق تنظیمات و رازها، محیط‌های توسعه و انتشار، چرخش کلید و جلوگیری از نشت اطلاعات.",
    excerptEn:
      "Learn why API keys do not belong in source code, how to separate configuration from secrets, and how to rotate credentials safely.",
    category: "امنیت",
    level: "متوسط",
    date: "۲۲ مهر ۱۴۰۵",
    dateISO: "2026-10-14",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Environment Variables","Secrets","Security","Deployment","DevOps"],
    content: "تقریباً هر برنامه واقعی به تنظیمات بیرونی نیاز دارد: آدرس پایگاه داده، کلید سرویس ایمیل، نام محیط اجرا یا Secret احراز هویت. اگر این اطلاعات داخل سورس کد نوشته شوند، تغییر محیط و محافظت از اطلاعات حساس دشوار می‌شود.\n\n## Configuration با Secret یکی نیست\n\nتنظیماتی مانند نام محیط، منطقه زمانی یا آدرس سرویس ممکن است محرمانه نباشند. اما رمز پایگاه داده، کلید API و Token امضا باید Secret محسوب شوند.\n\nهر Secret باید فقط در اختیار بخش‌هایی باشد که واقعاً به آن نیاز دارند.\n\n## محیط‌ها را جدا نگه دارید\n\n~~~text\nDevelopment\n   ├── دیتابیس آزمایشی\n   └── کلیدهای آزمایشی\n\nPreview\n   ├── دیتابیس Preview\n   └── کلیدهای محدود\n\nProduction\n   ├── دیتابیس اصلی\n   └── کلیدهای واقعی\n~~~\n\nقرار دادن Secret تولید در محیط توسعه یا Preview می‌تواند دامنه خسارت خطا یا افشای اطلاعات را افزایش دهد.\n\n## چند قانون مهم\n\n- فایل‌های محلی Secret را در Git Commit نکنید.\n- فایل نمونه مانند env.example فقط نام متغیرها و مقدارهای غیرمحرمانه یا Placeholder داشته باشد.\n- متغیرهایی که با NEXT_PUBLIC یا معادل آن برای کلاینت منتشر می‌شوند را عمومی فرض کنید.\n- Secret را در Log، پیام خطا یا Screenshot قرار ندهید.\n- برای هر سرویس و محیط، دسترسی حداقلی تعریف کنید.\n- کلیدهای مشکوک یا افشاشده را فوراً با نسخه جدید جایگزین و قبلی را باطل کنید.\n\n## چرا Rotation مهم است؟\n\nکلید محرمانه ممکن است اشتباهاً منتشر شود یا یک کارمند/سرویس دیگر دیگر به آن نیاز نداشته باشد. باید بتوان کلید را تعویض کرد، وابستگی‌ها را به‌روزرسانی کرد و نسخه قبلی را بدون توقف غیرضروری سرویس غیرفعال ساخت.\n\n## جمع‌بندی\n\nEnvironment Variable روش مناسبی برای جداکردن تنظیمات از کد است، اما خودبه‌خود Secret Manager کامل محسوب نمی‌شود. سطح دسترسی، نگهداری، Logها و امکان چرخش کلید باید در طراحی لحاظ شوند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای دوازده‌فاکتوری Configuration](https://12factor.net/config)\n- [راهنمای امنیت GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)\n",
  },
  {
    slug: "oauth-oidc-pkce-explained",
    title: "OAuth و OpenID Connect؛ تفاوت ورود با اجازه دسترسی چیست؟",
    titleEn: "OAuth and OpenID Connect: The Difference Between Login and Authorization",
    excerpt:
      "OAuth مجوز دسترسی می‌دهد و OIDC هویت کاربر را استاندارد می‌کند؛ نقش Authorization Code، PKCE، Access Token و ID Token را بدون پیچیده‌گویی می‌فهمیم.",
    excerptEn:
      "OAuth grants delegated access while OIDC standardizes identity. Understand authorization code, PKCE, access tokens and ID tokens.",
    category: "Authentication",
    level: "متوسط تا پیشرفته",
    date: "۱۹ مهر ۱۴۰۵",
    dateISO: "2026-10-11",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["OAuth 2.0","OpenID Connect","PKCE","Authentication","Security"],
    content: "دکمه «ورود با حساب دیگر» در بسیاری از وب‌سایت‌ها دیده می‌شود. اما پشت این دکمه چند مفهوم جدا وجود دارد که نباید با هم اشتباه گرفته شوند: احراز هویت می‌گوید کاربر کیست؛ مجوزدهی مشخص می‌کند چه منابعی را می‌تواند ببیند یا تغییر دهد.\n\n## OAuth برای چیست؟\n\nOAuth 2.0 چارچوبی برای واگذاری دسترسی است. مثلاً کاربر به یک برنامه اجازه می‌دهد از طرف او به بخشی از اطلاعات یک سرویس دسترسی پیدا کند. OAuth به‌تنهایی پروتکل کامل شناسایی هویت کاربر نیست.\n\nOpenID Connect یا OIDC لایه هویتی روی OAuth 2.0 اضافه می‌کند و مفهوم ID Token را برای انتقال ادعای هویت تعریف می‌کند.\n\n## Access Token و ID Token\n\nAccess Token برای دسترسی به Resource Server و API استفاده می‌شود. ID Token درباره احراز هویت و هویت کاربر در چارچوب OIDC است. این دو را به‌جای یکدیگر استفاده نکنید و اعتبارسنجی هرکدام را مطابق مشخصات انجام دهید.\n\n## چرا PKCE مهم است؟\n\nدر Authorization Code Flow، PKCE کمک می‌کند کدی که در مرحله ورود صادر شده، فقط توسط همان Client که درخواست را آغاز کرده قابل تبدیل به Token باشد. این روش برای برنامه‌های عمومی و جریان‌های مرورگری بسیار مهم است.\n\n## یک مسیر ساده\n\n~~~text\nکاربر\n  ↓\nبرنامه و درخواست ورود\n  ↓\nIdentity Provider\n  ↓\nتأیید کاربر و بازگشت Authorization Code\n  ↓\nتبادل Code با Token همراه PKCE\n  ↓\nاعتبارسنجی و ایجاد نشست برنامه\n~~~\n\n## اشتباهات خطرناک\n\n- استفاده از OAuth خام به‌عنوان جایگزین کامل Login.\n- اعتماد به داده هویت بدون اعتبارسنجی Token.\n- تطبیق‌ندادن دقیق Redirect URI.\n- نگهداری Token در محل نامناسب یا ثبت آن در Log.\n- استفاده از جریان‌های قدیمی و ناامن بدون بررسی راهنمای روز.\n\n## جمع‌بندی\n\nOAuth برای دسترسی واگذارشده و OIDC برای هویت است. انتخاب یک کتابخانه معتبر و پیروی از راهنمای امنیتی روز بهتر از پیاده‌سازی دستی پروتکل‌های پیچیده است.\n\n## برای مطالعه بیشتر\n\n- [سوالات متداول OAuth درباره تفاوت OAuth و OIDC](https://oauth.net/faq/)\n- [بهترین روش‌های امنیتی OAuth 2.0، RFC 9700](https://www.rfc-editor.org/rfc/rfc9700)\n",
  },
  {
    slug: "passkeys-webauthn-passwordless-login",
    title: "Passkey و WebAuthn؛ ورود بدون رمز عبور چگونه کار می‌کند؟",
    titleEn: "Passkeys and WebAuthn: How Passwordless Sign-In Works",
    excerpt:
      "کلید عمومی و خصوصی، تأیید دستگاه و اتصال Credential به دامنه را می‌شناسیم؛ مزایا، محدودیت‌ها و مسیر مهاجرت تدریجی از رمز عبور.",
    excerptEn:
      "Explore public/private keys, device verification and origin binding, along with benefits, limitations and a gradual migration path.",
    category: "Authentication",
    level: "متوسط تا پیشرفته",
    date: "۱۶ مهر ۱۴۰۵",
    dateISO: "2026-10-08",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Passkeys","WebAuthn","Authentication","Public Key Cryptography","Security"],
    content: "بسیاری از کاربران رمزهای تکراری انتخاب می‌کنند یا در معرض صفحه‌های جعلی ورود قرار می‌گیرند. Passkey تلاش می‌کند بخش بزرگی از این مشکل را با استفاده از اعتبارنامه مبتنی بر کلید عمومی حل کند.\n\n## Passkey چیست؟\n\nدر مدل WebAuthn، دستگاه کاربر یک جفت کلید ایجاد می‌کند. کلید خصوصی در اختیار Authenticator می‌ماند و کلید عمومی به سرویس ثبت‌کننده ارسال می‌شود. هنگام ورود، سرویس یک Challenge می‌فرستد و دستگاه با کلید خصوصی امضای دیجیتال تولید می‌کند. سرور با کلید عمومی آن را بررسی می‌کند.\n\n~~~text\nثبت‌نام:\nدستگاه → ساخت جفت کلید\nکلید عمومی → سرور\nکلید خصوصی → در Authenticator\n\nورود:\nسرور → Challenge\nدستگاه → امضای Challenge\nسرور → بررسی امضا\n~~~\n\n## چرا جعل صفحه ورود سخت‌تر می‌شود؟\n\nCredential به دامنه یا Relying Party مشخص متصل است. این ویژگی کمک می‌کند مرورگر یا Authenticator در دامنه‌ای متفاوت، اعتبارنامه همان سایت را ارائه نکند. به همین دلیل Passkey در برابر فیشینگ مقاوم‌تر از رمز عبور معمولی است.\n\n## آیا Passkey به معنی حذف همه رمزهاست؟\n\nنه لزوماً. محصول باید شرایط بازیابی حساب، دستگاه جدید، از دست‌رفتن وسیله و روش پشتیبانی را طراحی کند. همچنین تجربه بین پلتفرم‌ها و سیاست‌های سازمانی ممکن است متفاوت باشد.\n\n## مسیر پیاده‌سازی\n\n۱. ابتدا ورود فعلی و بازیابی حساب را ایمن کنید.\n۲. ثبت‌نام Passkey را به‌عنوان روش اختیاری اضافه کنید.\n۳. اعتبار Credential را روی سرور بررسی کنید.\n۴. Challenge را یک‌بارمصرف و کوتاه‌عمر نگه دارید.\n۵. مسیر حذف یا لغو Credential را در تنظیمات حساب بسازید.\n۶. رخدادهای امنیتی و دستگاه‌های ثبت‌شده را به کاربر نشان دهید.\n\n## نکته حریم خصوصی\n\nاز جمع‌آوری اطلاعات غیرضروری درباره دستگاه کاربر خودداری کنید. Credential ID، Public Key و Metadata را مطابق هدف امنیتی و سیاست نگهداری داده مدیریت کنید.\n\n## جمع‌بندی\n\nPasskey فقط یک فرم ورود زیباتر نیست؛ تغییر مدل احراز هویت از راز مشترک به اثبات مالکیت کلید است. WebAuthn استاندارد فنی این مدل را تعریف می‌کند و پیاده‌سازی خوب باید بازیابی حساب و تجربه چنددستگاهی را نیز پوشش دهد.\n\n## برای مطالعه بیشتر\n\n- [استاندارد WebAuthn Level 3 در W3C](https://www.w3.org/TR/webauthn-3/)\n- [راهنمای Passkeys در FIDO Alliance](https://fidoalliance.org/passkeys/)\n",
  },
  {
    slug: "cors-vs-csrf-web-security",
    title: "CORS و CSRF چه تفاوتی دارند؟ دو مفهوم متفاوت در امنیت وب",
    titleEn: "CORS vs. CSRF: Two Different Concepts in Web Security",
    excerpt:
      "CORS مجوز خواندن پاسخ میان Originها را کنترل می‌کند و CSRF سوءاستفاده از نشست کاربر است؛ نقش Cookie، SameSite و Token را می‌فهمیم.",
    excerptEn:
      "CORS governs cross-origin response access, while CSRF abuses a user's authenticated session. Understand cookies, SameSite and tokens.",
    category: "امنیت وب",
    level: "متوسط تا پیشرفته",
    date: "۱۳ مهر ۱۴۰۵",
    dateISO: "2026-10-05",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["CORS","CSRF","Cookies","Security","Web"],
    content: "CORS و CSRF در گفتگوهای امنیت وب زیاد کنار هم قرار می‌گیرند، اما یک چیز نیستند. CORS مکانیزمی در مرورگر برای کنترل دسترسی کد یک Origin به پاسخ Origin دیگر است. CSRF نوعی حمله است که در آن مرورگر کاربر را وادار می‌کنند در حالی که نشست معتبر دارد، درخواست ناخواسته‌ای به یک سایت ارسال کند.\n\n## CORS دقیقاً چه می‌کند؟\n\nمرورگر برای درخواست‌های Cross-Origin، قواعد CORS را بررسی می‌کند. سرور با Headerهای مشخص اعلام می‌کند کدام Origin اجازه خواندن پاسخ را دارد. این موضوع به معنی جلوگیری از همه درخواست‌های بین‌سایتی نیست؛ بعضی درخواست‌ها ممکن است ارسال شوند اما پاسخ برای کد صفحه قابل خواندن نباشد.\n\n## CSRF چگونه رخ می‌دهد؟\n\nاگر سایت برای احراز هویت از Cookie استفاده کند، مرورگر ممکن است آن Cookie را همراه درخواست به سایت ارسال کند. مهاجم می‌تواند صفحه‌ای بسازد که مرورگر کاربر واردشده را به ارسال یک درخواست تغییر‌دهنده وضعیت ترغیب کند.\n\n## دفاع چندلایه\n\n- برای عملیات حساس از CSRF Token معتبر استفاده کنید.\n- Cookie نشست را با Secure و HttpOnly و سیاست SameSite مناسب تنظیم کنید.\n- عملیات تغییر‌دهنده وضعیت را با GET انجام ندهید.\n- Origin و Fetch Metadata را طبق معماری بررسی کنید.\n- در عملیات مالی یا حساس، تأیید دوباره و کنترل وضعیت سمت سرور را در نظر بگیرید.\n\nSameSite یک لایه دفاعی مفید است، اما جایگزین همه روش‌های مقابله با CSRF نیست. همچنین CORS به‌تنهایی محافظ CSRF محسوب نمی‌شود.\n\n## مثال مفهومی\n\n~~~text\nCORS:\nآیا JavaScript این Origin مجاز است پاسخ را بخواند؟\n\nCSRF:\nآیا درخواست کاربرِ دارای نشست، واقعاً با قصد او ارسال شده است؟\n~~~\n\n## اشتباه رایج\n\nبازکردن دسترسی CORS برای همه Originها همراه Credential می‌تواند ریسک جدی ایجاد کند. لیست Originها باید مشخص و محدود باشد؛ از Wildcard برای ساده‌کردن توسعه Production استفاده نکنید.\n\n## جمع‌بندی\n\nCORS درباره مرز دسترسی بین Originهاست؛ CSRF درباره سوءاستفاده از اعتبار نشست. شناخت تفاوت آن‌ها کمک می‌کند راه‌حل درست را در جای درست استفاده کنیم.\n\n## برای مطالعه بیشتر\n\n- [راهنمای CSRF در MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF)\n- [راهنمای CORS در MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)\n",
  },
  {
    slug: "content-security-policy-practical",
    title: "Content Security Policy چیست؟ یک لایه دفاعی مهم برای کاهش خطر XSS",
    titleEn: "What Is Content Security Policy? A Practical Layer Against XSS",
    excerpt:
      "با محدودکردن منابع Script، Style، تصویر و Frame می‌توان سطح حمله مرورگر را کاهش داد؛ سیاست CSP را مرحله‌ای و بدون شکستن سایت فعال کنیم.",
    excerptEn:
      "Restrict scripts, styles, images and frames to reduce browser attack surface, and roll out CSP gradually without breaking the site.",
    category: "امنیت وب",
    level: "متوسط تا پیشرفته",
    date: "۱۰ مهر ۱۴۰۵",
    dateISO: "2026-10-02",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["CSP","XSS","HTTP Headers","Web Security","Frontend"],
    content: "مرورگر برای نمایش یک صفحه ممکن است Script، تصویر، فونت و منابع دیگری را از چند دامنه بارگذاری کند. اگر یک مهاجم بتواند Script ناخواسته‌ای وارد صفحه کند، ممکن است از اعتماد مرورگر به سایت سوءاستفاده کند. Content Security Policy یا CSP به سرور اجازه می‌دهد سیاستی برای منابع مجاز تعریف کند.\n\n## CSP چه کاری انجام می‌دهد؟\n\nسیاست CSP با Header پاسخ ارسال می‌شود و مشخص می‌کند مرورگر منابع را از کجا بپذیرد. برای مثال، می‌توان منابع پیش‌فرض را محدود کرد، محل Scriptهای مجاز را تعیین کرد و اجرای محتوای درون‌خطی ناخواسته را مسدود کرد.\n\n## شروع با Report-Only\n\nبهتر است ابتدا سیاست را در حالت گزارش‌گیری آزمایش کنید. این حالت تخلف‌ها را گزارش می‌کند اما لزوماً آن‌ها را مسدود نمی‌کند. پس از بررسی گزارش‌ها، سیاست را سخت‌گیرانه‌تر کنید.\n\n~~~http\nContent-Security-Policy-Report-Only:\n  default-src 'self';\n  img-src 'self' https:;\n  object-src 'none';\n  base-uri 'self';\n  frame-ancestors 'none';\n~~~\n\nاین یک نمونه آموزشی است، نه سیاست آماده برای هر سایت. ممکن است اپلیکیشن به منابع مجاز دیگری مانند API، فونت، تصویر یا سرویس تحلیل نیاز داشته باشد.\n\n## Nonce و Hash\n\nبرای Scriptهای درون‌خطی مورداعتماد می‌توان از Nonce تصادفی و مخصوص هر پاسخ یا Hash محتوای دقیق استفاده کرد. اضافه‌کردن unsafe-inline فقط برای رفع یک خطای ساده می‌تواند مزیت سیاست را کاهش دهد.\n\n## روند استقرار\n\n۱. فهرست منابع موردنیاز را استخراج کنید.\n۲. Report-Only را فعال کنید.\n۳. گزارش‌های واقعی را بررسی و منابع غیرضروری را حذف کنید.\n۴. سیاست را به‌تدریج سخت‌گیرانه‌تر کنید.\n۵. مسیرهای اصلی، فرم‌ها و ابزارهای ثالث را تست کنید.\n۶. گزارش‌ها را پس از انتشار زیر نظر داشته باشید.\n\n## CSP جایگزین کدنویسی امن نیست\n\nخروجی کاربر باید درست Escape یا Sanitise شود و از روش‌های امن DOM استفاده شود. CSP یک لایه دفاعی اضافه است؛ نه مجوزی برای قراردادن داده غیرقابل اعتماد در HTML.\n\n## جمع‌بندی\n\nCSP به مرورگر می‌گوید چه منابعی را بپذیرد. سیاست خوب باید متناسب با معماری واقعی سایت باشد و با گزارش‌گیری و آزمایش تدریجی استقرار پیدا کند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای CSP در MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)\n- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)\n",
  },
  {
    slug: "github-actions-workflow-security",
    title: "امنیت GitHub Actions؛ چطور Pipeline را بدون دسترسی اضافه اجرا کنیم؟",
    titleEn: "GitHub Actions Security: Running Pipelines with Least Privilege",
    excerpt:
      "Workflowها بخشی از زنجیره تأمین نرم‌افزارند؛ مجوز GITHUB_TOKEN، نسخه Actionها، Secretها و اعتماد به Pull Request خارجی را بررسی می‌کنیم.",
    excerptEn:
      "Workflows are part of the software supply chain. Review token permissions, pinned actions, secrets and untrusted pull requests.",
    category: "Git و GitHub",
    level: "متوسط تا پیشرفته",
    date: "۷ مهر ۱۴۰۵",
    dateISO: "2026-09-29",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["GitHub Actions","CI/CD","Security","DevOps","Supply Chain"],
    content: "GitHub Actions می‌تواند تست و Build و انتشار پروژه را خودکار کند؛ اما Workflow نیز کدی است که با مجوزهایی اجرا می‌شود. اگر یک Workflow بیش از نیاز دسترسی داشته باشد یا یک Action غیرقابل اعتماد اجرا کند، امنیت Repository و محیط انتشار تحت تأثیر قرار می‌گیرد.\n\n## اصل کمترین دسترسی\n\nهر Workflow باید فقط مجوزهایی را داشته باشد که واقعاً لازم دارد. اگر مرحله‌ای فقط باید کد را بخواند، به آن مجوز نوشتن محتوا ندهید.\n\n~~~yaml\npermissions:\n  contents: read\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test\n~~~\n\nاین نمونه آموزشی است؛ نسخه Action و نیاز واقعی Workflow را پیش از استفاده بررسی کنید. برای Job انتشار، مجوزهای لازم باید فقط به همان Job داده شوند.\n\n## Actionهای ثالث را بررسی کنید\n\nAction خارجی می‌تواند با مجوز Workflow کار کند. منبع، نگهدارنده، تاریخچه و تغییرات آن را بررسی کنید و در محیط‌های حساس از ارجاع به Commit SHA ثابت استفاده کنید تا تغییر ناخواسته نسخه به‌صورت خودکار وارد Pipeline نشود.\n\n## Pull Request از کد غیرقابل اعتماد\n\nکد Pull Request خارجی را مثل کد مورداعتماد خودتان اجرا نکنید. مخصوصاً Secretهای انتشار را در Workflowهایی که از Fork می‌آیند در معرض کد ناشناس قرار ندهید. رویدادها و سطح دسترسی Jobها را با دقت انتخاب کنید.\n\n## احراز هویت بدون کلید بلندمدت\n\nدر بعضی ارائه‌دهندگان Cloud، OIDC اجازه می‌دهد Workflow برای مدت محدود هویت خود را اثبات کند و اعتبارنامه موقت دریافت کند. این روش می‌تواند نیاز به ذخیره Secret بلندمدت را کاهش دهد؛ البته اعتماد باید در هر دو سمت درست پیکربندی شود.\n\n## چک‌لیست پیش از انتشار\n\n- مجوزهای GITHUB_TOKEN حداقلی هستند.\n- Secret فقط در Job لازم در دسترس است.\n- Actionهای ثالث بررسی و نسخه آن‌ها کنترل شده است.\n- Pull Request ناشناس به Secretهای Production دسترسی ندارد.\n- Logها اطلاعات حساس را چاپ نمی‌کنند.\n- دسترسی انتشار از دسترسی تست جداست.\n\n## جمع‌بندی\n\nPipeline بخشی از معماری امنیتی محصول است. اتوماتیک‌بودن نباید به معنی اعتماد بی‌حد باشد؛ هر Workflow را مثل یک سرویس با هویت، مجوز و ورودی مستقل طراحی کنید.\n\n## برای مطالعه بیشتر\n\n- [راهنمای امنیت GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)\n- [Hardening استقرار با OIDC](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments)\n",
  },
  {
    slug: "preview-deployments-feature-flags",
    title: "Preview Deployment و Feature Flag؛ قبل از انتشار عمومی، تغییر را امن آزمایش کنیم",
    titleEn: "Preview Deployments and Feature Flags: Testing Changes Before Public Release",
    excerpt:
      "محیط Preview برای بررسی نسخه و Feature Flag برای کنترل قابلیت است؛ تفاوت آن‌ها، کاربردشان در تیم و نکات حفظ داده و دسترسی را می‌آموزیم.",
    excerptEn:
      "Preview environments validate a build, while feature flags control behavior. Learn how to use both while protecting data and access.",
    category: "زیرساخت و انتشار",
    level: "متوسط",
    date: "۴ مهر ۱۴۰۵",
    dateISO: "2026-09-26",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Preview Deployment","Feature Flags","Release","CI/CD","Testing"],
    content: "در پروژه‌های کوچک، توسعه‌دهنده ممکن است تغییر را مستقیم روی نسخه اصلی منتشر کند. اما هرچه کاربران و قابلیت‌ها بیشتر شوند، بهتر است پیش از انتشار عمومی، نسخه جدید در محیطی جداگانه بررسی شود و فعال‌شدن قابلیت نیز از Deploy جدا باشد.\n\n## Preview Deployment چیست؟\n\nPreview یک نسخه قابل مشاهده از Build مشخص است؛ معمولاً با URL مستقل. تیم می‌تواند ظاهر، رفتار و اتصال به سرویس‌های آزمایشی را قبل از ادغام یا انتشار بررسی کند.\n\nPreview باید داده و Secret مخصوص خودش را داشته باشد. استفاده بی‌فکر از پایگاه داده اصلی یا اطلاعات واقعی کاربران در محیط Preview، ریسک غیرضروری ایجاد می‌کند.\n\n## Feature Flag چیست؟\n\nFeature Flag شرطی در برنامه است که روشن یا خاموش‌بودن یک قابلیت را کنترل می‌کند. مثلاً رابط جدید سفارش می‌تواند Deploy شده باشد اما فقط برای گروه کوچکی از کاربران فعال شود.\n\n~~~ts\nconst isNewCheckoutEnabled =\n  await featureFlags.isEnabled(\"new-checkout\", user);\n\nif (isNewCheckoutEnabled) {\n  return <NewCheckout />;\n}\n\nreturn <ClassicCheckout />;\n~~~\n\nاین مثال مفهومی است؛ سامانه Flag باید دسترسی، ثبت تغییرات و مقدار پیش‌فرض امن داشته باشد.\n\n## فرق این دو\n\nPreview نشان می‌دهد Build فعلی چگونه کار می‌کند. Feature Flag تعیین می‌کند یک قابلیت در محصول برای چه کسانی فعال باشد. این دو مکمل هم هستند اما جای یکدیگر را نمی‌گیرند.\n\n## خطر Flagهای فراموش‌شده\n\nFlag موقت اگر سال‌ها باقی بماند، شاخه‌های شرطی و پیچیدگی نگهداری را افزایش می‌دهد. برای هر Flag مالک، تاریخ بازبینی و برنامه حذف مشخص کنید.\n\n## چک‌لیست\n\n- محیط Preview از داده Production جداست.\n- لینک‌های Preview در صورت نیاز محافظت می‌شوند.\n- Secretهای هر محیط تفکیک شده‌اند.\n- Flagها ثبت و قابل بازگشت هستند.\n- قابلیت‌های حساس فقط سمت سرور کنترل می‌شوند.\n- Flagهای قدیمی پس از پایان آزمایش حذف می‌شوند.\n\n## جمع‌بندی\n\nانتشار کد و فعال‌کردن قابلیت دو تصمیم جدا هستند. Preview کمک می‌کند نسخه را بررسی کنیم و Feature Flag امکان انتشار تدریجی را می‌دهد؛ ترکیب درست آن‌ها ریسک تغییرات بزرگ را کمتر می‌کند.\n\n## برای مطالعه بیشتر\n\n- [مستندات Preview Deployments در Vercel](https://vercel.com/docs/deployments/preview-deployments)\n- [راهنمای Feature Flags در Martin Fowler](https://martinfowler.com/articles/feature-toggles.html)\n",
  },
  {
    slug: "core-web-vitals-practical-optimization",
    title: "Core Web Vitals در عمل؛ LCP، INP و CLS را چگونه بهتر کنیم؟",
    titleEn: "Core Web Vitals in Practice: Improving LCP, INP and CLS",
    excerpt:
      "سه معیار تجربه واقعی کاربر را با روش اندازه‌گیری و چند اقدام عملی بررسی می‌کنیم؛ از تصویر Hero تا JavaScript سنگین و پرش چیدمان.",
    excerptEn:
      "Understand three real-user experience metrics and practical improvements, from hero images to heavy JavaScript and layout shifts.",
    category: "Performance",
    level: "متوسط تا پیشرفته",
    date: "۱ مهر ۱۴۰۵",
    dateISO: "2026-09-23",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Core Web Vitals","LCP","INP","CLS","Web Performance"],
    content: "وب‌سایت سریع فقط سایتی نیست که فایل‌های کمی داشته باشد. کاربر باید محتوای اصلی را سریع ببیند، بتواند بدون تأخیر با صفحه تعامل کند و هنگام بارگذاری با جابه‌جایی ناگهانی عناصر روبه‌رو نشود. Core Web Vitals سه جنبه مهم از این تجربه را اندازه‌گیری می‌کنند.\n\n## سه معیار اصلی\n\n**LCP:** زمان نمایش بزرگ‌ترین بخش محتوایی قابل مشاهده در محدوده اولیه صفحه را اندازه می‌گیرد. تصویر Hero یا تیتر بزرگ ممکن است عنصر اصلی باشد.\n\n**INP:** پاسخ‌گویی صفحه به تعامل کاربر را می‌سنجد؛ مثل کلیک، لمس یا ورود داده. کار طولانی روی Main Thread می‌تواند آن را بدتر کند.\n\n**CLS:** جابه‌جایی ناخواسته عناصر قابل مشاهده را اندازه می‌گیرد. تصویر بدون فضای رزروشده یا تبلیغی که ناگهان ظاهر می‌شود می‌تواند باعث پرش صفحه شود.\n\n## از اندازه‌گیری شروع کنید\n\nابزار آزمایشگاهی برای پیدا کردن مشکل مفید است، اما داده میدانی تجربه کاربران واقعی را نشان می‌دهد. شبکه موبایل، دستگاه کم‌قدرت و تفاوت منطقه جغرافیایی می‌توانند نتیجه را تغییر دهند.\n\n## راهکارهای عملی\n\nبرای LCP:\n- تصویر اصلی را فشرده و در اندازه مناسب ارائه کنید.\n- منابع حیاتی را زودتر در دسترس مرورگر قرار دهید.\n- از مسدودکردن رندر با فایل‌های غیرضروری پرهیز کنید.\n- پاسخ سرور را اندازه بگیرید.\n\nبرای INP:\n- وظایف طولانی JavaScript را خرد کنید.\n- محاسبات سنگین را از مسیر تعامل جدا کنید.\n- Listenerهای غیرضروری را کم کنید.\n- حجم و اجرای اسکریپت‌های ثالث را کنترل کنید.\n\nبرای CLS:\n- برای تصویر و ویدئو ابعاد مشخص تعیین کنید.\n- فضای محتوای دیررس را از ابتدا رزرو کنید.\n- فونت را با Fallback و رفتار مناسب بارگذاری کنید.\n- عنصر جدید را بالای محتوای در حال خواندن وارد نکنید.\n\n## یک قانون مهم\n\nامتیاز خوب Lighthouse به‌تنهایی تضمین نمی‌کند کاربران واقعی تجربه خوبی دارند. معیارها را در صفحه‌های مهم و در دستگاه‌های مختلف دنبال کنید.\n\n## جمع‌بندی\n\nLCP درباره نمایش محتوای اصلی، INP درباره پاسخ‌گویی و CLS درباره ثبات چیدمان است. هر سه را با داده اندازه بگیرید و به‌جای بهینه‌سازی نمایشی، روی مانع واقعی تجربه کاربر تمرکز کنید.\n\n## برای مطالعه بیشتر\n\n- [راهنمای Core Web Vitals در web.dev](https://web.dev/articles/vitals)\n- [روش تعیین آستانه‌های Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds)\n",
  },
  {
    slug: "image-font-optimization-web",
    title: "بهینه‌سازی تصویر و فونت در وب؛ کیفیت خوب با انتقال داده کمتر",
    titleEn: "Optimizing Images and Fonts on the Web Without Sacrificing Quality",
    excerpt:
      "فرمت تصویر، اندازه واقعی، Lazy Loading، اولویت تصویر اصلی و بارگذاری فونت را بررسی می‌کنیم؛ با چک‌لیست کاربردی برای صفحات سریع‌تر.",
    excerptEn:
      "Explore image formats, responsive dimensions, lazy loading, hero image priority and font loading for faster pages.",
    category: "Performance",
    level: "متوسط",
    date: "۲۹ شهریور ۱۴۰۵",
    dateISO: "2026-09-20",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Image Optimization","Fonts","Performance","LCP","Frontend"],
    content: "تصویر و فونت از بخش‌های مهم ظاهر یک سایت‌اند، اما اگر بدون برنامه بارگذاری شوند می‌توانند زمان نمایش صفحه و مصرف داده را افزایش دهند. هدف بهینه‌سازی، حذف کیفیت نیست؛ ارائه همان تجربه با فایل و درخواست مناسب‌تر است.\n\n## تصویر را متناسب با محل نمایش بفرستید\n\nیک تصویر بزرگ برای کارت کوچک محصول، داده غیرضروری منتقل می‌کند. نسخه‌های مختلف در اندازه‌های متفاوت بسازید و اجازه دهید مرورگر بر اساس فضای نمایش و وضوح دستگاه انتخاب کند.\n\nفرمت‌هایی مانند WebP و AVIF در بسیاری از تصاویر می‌توانند حجم کمتری نسبت به JPEG یا PNG داشته باشند؛ اما پشتیبانی مرورگر، نوع تصویر و هزینه تبدیل را نیز بررسی کنید.\n\n## Lazy Loading برای همه تصاویر مناسب نیست\n\nتصویری که پایین صفحه قرار دارد می‌تواند با Lazy Loading دیرتر دریافت شود. اما تصویر اصلی بالای صفحه که برای LCP مهم است، نباید به‌خاطر Lazy Loading با تأخیر شروع شود. اولویت بارگذاری را بر اساس جایگاه واقعی تصویر تنظیم کنید.\n\n## فونت چگونه روی صفحه اثر می‌گذارد؟\n\nفونت فارسی با وزن‌های متعدد می‌تواند حجم زیادی داشته باشد. فقط وزن‌های لازم را بارگذاری کنید، از فرمت مناسب مانند WOFF2 استفاده کنید و برای نمایش متن پیش از آماده‌شدن فونت، Fallback مناسب تعیین کنید.\n\n~~~css\n@font-face {\n  font-family: \"SiteFont\";\n  src: url(\"/fonts/site-regular.woff2\") format(\"woff2\");\n  font-weight: 400;\n  font-display: swap;\n}\n~~~\n\n## چک‌لیست تصویر\n\n- عرض و ارتفاع واقعی را مشخص کنید.\n- نسخه مناسب موبایل و دسکتاپ ارائه دهید.\n- تصویر اصلی صفحه را با اولویت مناسب بارگذاری کنید.\n- تصاویر پایین صفحه را Lazy Load کنید.\n- فایل‌های بزرگ را پیش از انتشار فشرده کنید.\n- برای تصاویر تزئینی Alt خالی و برای تصویر معنادار Alt توصیفی بنویسید.\n\n## چک‌لیست فونت\n\n- فقط وزن‌های موردنیاز را نگه دارید.\n- برای متن حیاتی از بارگذاری درست و به‌موقع استفاده کنید.\n- از بارگذاری هم‌زمان چند خانواده فونت غیرضروری پرهیز کنید.\n- تفاوت چیدمان قبل و بعد از بارگذاری فونت را آزمایش کنید.\n\n## جمع‌بندی\n\nتصویر و فونت هم بخشی از طراحی‌اند و هم بخشی از عملکرد. فایل بهینه، اندازه درست و اولویت بارگذاری مناسب می‌تواند تجربه را بدون قربانی‌کردن هویت بصری بهتر کند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای بهینه‌سازی تصاویر در web.dev](https://web.dev/learn/images/)\n- [راهنمای بهینه‌سازی فونت در web.dev](https://web.dev/articles/optimize-webfont-loading)\n",
  },
  {
    slug: "design-tokens-scalable-design-system",
    title: "Design Token چیست؟ چطور رنگ و فاصله‌ها را به یک سیستم طراحی تبدیل کنیم؟",
    titleEn: "What Are Design Tokens? Turning Colors and Spacing into a Design System",
    excerpt:
      "به‌جای رنگ‌های پراکنده و فاصله‌های تصادفی، مقیاس طراحی بسازیم؛ از Tokenهای رنگ و تایپوگرافی تا Theme، دسترسی‌پذیری و نگهداری آسان.",
    excerptEn:
      "Replace scattered colors and arbitrary spacing with a coherent design scale, covering color, typography, themes and maintainability.",
    category: "تجربه کاربری",
    level: "متوسط",
    date: "۲۶ شهریور ۱۴۰۵",
    dateISO: "2026-09-17",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Design System","Design Tokens","CSS","UI","Frontend"],
    content: "در یک پروژه کوچک شاید انتخاب رنگ به‌صورت مستقیم داخل هر کامپوننت مشکلی ایجاد نکند. اما وقتی تعداد صفحه‌ها و اجزای رابط زیاد می‌شود، یک رنگ آبی در چند فایل با کدهای کمی متفاوت تکرار می‌شود و اصلاح ظاهر کلی دشوار خواهد شد. Design Token این مقدارها را به نام‌های معنادار تبدیل می‌کند.\n\n## به‌جای مقدار خام، نقش را نام‌گذاری کنید\n\nبه‌جای اینکه کامپوننت بداند رنگ دقیقاً چیست، باید بداند این رنگ برای پس‌زمینه اصلی، متن کم‌اهمیت یا وضعیت خطا استفاده می‌شود.\n\n~~~css\n:root {\n  --color-background: #ffffff;\n  --color-foreground: #172033;\n  --color-primary: #2563eb;\n  --color-muted: #64748b;\n  --space-2: 0.5rem;\n  --space-4: 1rem;\n  --radius-card: 1rem;\n}\n~~~\n\nنام‌های مبتنی بر نقش کمک می‌کنند Theme روشن و تاریک بدون تغییر همه کامپوننت‌ها تعریف شود.\n\n## چه چیزهایی Token می‌شوند؟\n\n- رنگ‌های معنایی و حالت‌های تعاملی\n- اندازه و وزن فونت\n- فاصله‌ها و Grid\n- Radius و Shadow\n- زمان و منحنی حرکت\n- عرض محتوا و Breakpointهای طراحی\n\nلازم نیست از روز اول صدها Token تعریف کنید. از چیزهایی شروع کنید که واقعاً در پروژه تکرار می‌شوند.\n\n## Token با کامپوننت فرق دارد\n\nToken مقدار پایه را مشخص می‌کند؛ کامپوننت الگوی قابل استفاده مجدد می‌سازد. مثلاً یک Button از رنگ، فاصله، Radius و حالت Focus استفاده می‌کند. اگر توکن Primary تغییر کند، همه دکمه‌های وابسته می‌توانند هماهنگ شوند.\n\n## اشتباه رایج: ساختن سیستم بیش‌ازحد پیچیده\n\nاگر برای هر جزء یک Token اختصاصی بسازیم، سیستم از هدف خود دور می‌شود. Tokenها باید مقیاس قابل فهمی داشته باشند و در مستندات مشخص شود هر کدام چه کاربردی دارد.\n\n## کیفیت و دسترسی‌پذیری\n\nرنگ‌های متن و پس‌زمینه را از نظر کنتراست بررسی کنید. حالت Focus، Disabled و Error فقط نباید با رنگ قابل تشخیص باشند؛ از متن، آیکون یا نشانه کمکی نیز استفاده کنید.\n\n## جمع‌بندی\n\nDesign Token زبان مشترک طراحی و کد است. این سیستم باعث می‌شود ظاهر محصول به‌جای مجموعه‌ای از تصمیم‌های پراکنده، از قواعدی قابل نگهداری پیروی کند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای Design Tokens Community Group](https://www.designtokens.org/)\n- [راهنمای CSS Custom Properties در MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)\n",
  },
  {
    slug: "rtl-localization-bilingual-web-apps",
    title: "ساخت وب‌سایت چندزبانه فارسی و انگلیسی؛ RTL فقط چرخاندن متن نیست",
    titleEn: "Building Persian and English Websites: RTL Is More Than Reversing Text",
    excerpt:
      "جهت نوشتار، تاریخ و عدد، فونت، آیکون، Layout و تست دو زبانه را بررسی می‌کنیم؛ با راهکارهایی برای جلوگیری از رابط‌های نامتقارن.",
    excerptEn:
      "Handle writing direction, dates, numbers, fonts, icons, layouts and bilingual testing without creating fragile mirrored interfaces.",
    category: "تجربه کاربری",
    level: "متوسط",
    date: "۲۳ شهریور ۱۴۰۵",
    dateISO: "2026-09-14",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["RTL","i18n","Localization","Persian","Accessibility"],
    content: "اضافه‌کردن زبان فارسی به یک سایت انگلیسی فقط تغییر ترجمه متن‌ها نیست. فارسی از راست به چپ نوشته می‌شود، تاریخ و قالب عدد متفاوتی دارد و ترکیب متن فارسی با URL، کد یا عبارت لاتین می‌تواند ترتیب بصری را پیچیده کند.\n\n## جهت را در سطح سند مشخص کنید\n\n~~~html\n<html lang=\"fa\" dir=\"rtl\">\n~~~\n\nبرای نسخه انگلیسی، مقدار زبان و جهت باید متناسب با همان زبان تغییر کند. استفاده از ویژگی‌های CSS منطقی مانند margin-inline-start به‌جای left و right باعث می‌شود بسیاری از کامپوننت‌ها بدون دو نسخه جداگانه کار کنند.\n\n## متن ترکیبی را مدیریت کنید\n\nشناسه، شماره تلفن، آدرس ایمیل، URL و کد بهتر است در بخش مناسب جهت مستقل داشته باشند. برای مقدارهای LTR داخل متن RTL می‌توان از dir یا عنصر دارای direction مناسب استفاده کرد تا ترتیب علائم به‌هم نریزد.\n\n## فقط ترجمه کافی نیست\n\nیک تاریخ میلادی و شمسی، ترتیب روز و ماه، جداکننده هزارگان و شکل ارقام باید آگاهانه مدیریت شوند. بهتر است تاریخ اصلی در داده به‌صورت ISO ذخیره شود و نمایش آن با تنظیمات محلی انجام شود. این کار محاسبه، مرتب‌سازی و تولید RSS را مطمئن‌تر می‌کند.\n\n## آیکون‌ها را بی‌دلیل Mirror نکنید\n\nفلش «بازگشت» ممکن است جهت‌دار باشد، اما آیکون ذره‌بین یا تنظیمات نباید صرفاً به‌خاطر RTL برعکس شود. برای هر آیکون از نظر معنای آن تصمیم بگیرید.\n\n## چک‌لیست تست دو زبانه\n\n- عنوان بلند فارسی و انگلیسی را آزمایش کنید.\n- فرم، خطا و Placeholder هر دو زبان را ببینید.\n- جدول، Breadcrumb و منو را بررسی کنید.\n- متن فارسی و کد لاتین را کنار هم قرار دهید.\n- در موبایل، اسکرول افقی ناخواسته را بررسی کنید.\n- تاریخ و اعداد را با Locale درست نمایش دهید.\n- فونت دارای پوشش حروف فارسی و لاتین انتخاب کنید.\n\n## جمع‌بندی\n\nLocalization یعنی تطبیق تجربه با زبان و منطقه؛ نه فقط ترجمه واژه‌ها. اگر جهت، تاریخ، عدد، فونت و Layout از ابتدا جزو معماری باشند، سایت چندزبانه پایدارتر و حرفه‌ای‌تر خواهد بود.\n\n## برای مطالعه بیشتر\n\n- [راهنمای زبان و جهت در HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir)\n- [راهنمای Internationalization در W3C](https://www.w3.org/International/)\n",
  },
  {
    slug: "reliable-ui-loading-empty-error-states",
    title: "Loading، Empty و Error State؛ سه حالت فراموش‌شده در طراحی رابط کاربری",
    titleEn: "Loading, Empty and Error States: Three Often-Forgotten UI States",
    excerpt:
      "یک صفحه فقط حالت موفق ندارد؛ تجربه مناسب هنگام انتظار، نبود داده و خطا را طراحی کنیم تا کاربر همیشه بداند چه اتفاقی افتاده است.",
    excerptEn:
      "A page has more than a success state. Design clear waiting, empty and failure experiences so users always know what is happening.",
    category: "تجربه کاربری",
    level: "همه سطوح",
    date: "۲۰ شهریور ۱۴۰۵",
    dateISO: "2026-09-11",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["UX","UI States","Loading","Error Handling","Frontend"],
    content: "یک صفحه ممکن است در طراحی اولیه عالی به نظر برسد، اما وقتی شبکه کند است، داده‌ای وجود ندارد یا API خطا می‌دهد، تجربه کاربر از بین برود. طراحی حرفه‌ای فقط حالت موفق را نشان نمی‌دهد؛ مسیرهای غیرعادی و موقت را هم پیش‌بینی می‌کند.\n\n## Loading State\n\nکاربر باید بفهمد درخواست در حال انجام است. برای بخش‌های کوچک می‌توان از Spinner و برای ساختارهای بزرگ‌تر از Skeleton استفاده کرد. اگر عملیات زمان‌بر است، متن توضیحی یا درصد پیشرفت واقعی مفیدتر از انیمیشن بی‌پایان است.\n\n## Empty State\n\nخالی‌بودن همیشه خطا نیست. ممکن است کاربر هنوز سفارشی نداشته باشد یا جست‌وجوی او نتیجه‌ای پیدا نکرده باشد. Empty State باید دلیل احتمالی و اقدام بعدی را نشان دهد؛ مثلاً تغییر فیلتر یا ساخت اولین مورد.\n\n## Error State\n\nپیام خطا باید بگوید چه اتفاقی افتاده و کاربر چه کاری می‌تواند انجام دهد. برای قطع موقت شبکه، Retry منطقی است؛ برای ورودی نامعتبر، اصلاح فرم لازم است. دکمه Retry را برای خطای غیرقابل‌تکرار بدون تغییر ورودی قرار ندهید.\n\n## یک مدل ساده\n\n~~~text\nIdle\n  ↓\nLoading\n  ├── Success → Content\n  ├── Empty → Helpful Empty State\n  └── Failure → Error + Recovery Action\n~~~\n\n## مراقب درخواست‌های هم‌زمان باشید\n\nاگر کاربر هنگام بارگذاری فیلتر را تغییر دهد، ممکن است پاسخ قدیمی دیرتر از پاسخ جدید برسد و روی صفحه بنشیند. برای جلوگیری از این وضعیت، درخواست قبلی را لغو کنید یا شناسه درخواست را بررسی کنید تا فقط آخرین پاسخ معتبر نمایش داده شود.\n\n## چک‌لیست تجربه\n\n- هر وضعیت پیام و ظاهر مشخص دارد.\n- عملیات تکراری ناخواسته جلوگیری می‌شود.\n- دکمه‌ها در زمان مناسب فعال یا غیرفعال‌اند.\n- پیام خطا قابل فهم است.\n- داده قبلی در صورت مناسب‌بودن حفظ می‌شود.\n- حالت‌ها با صفحه‌خوان و کیبورد نیز قابل استفاده‌اند.\n\n## جمع‌بندی\n\nLoading، Empty و Error بخش فرعی رابط نیستند؛ بخشی از مسیر اصلی کاربرند. طراحی این حالت‌ها باعث می‌شود محصول در شرایط واقعی قابل اعتمادتر و قابل فهم‌تر باشد.\n\n## برای مطالعه بیشتر\n\n- [راهنمای طراحی وضعیت‌های رابط کاربری در Material Design](https://m3.material.io/)\n- [راهنمای دسترس‌پذیری تعامل‌ها در W3C](https://www.w3.org/WAI/fundamentals/)\n",
  },
  {
    slug: "testing-fixtures-mocks-deterministic-tests",
    title: "Test Fixture و Mock؛ چطور تست قابل تکرار و قابل اعتماد بنویسیم؟",
    titleEn: "Test Fixtures and Mocks: Writing Repeatable, Trustworthy Tests",
    excerpt:
      "تست خوب نباید به ترتیب اجرا، شبکه واقعی یا داده تصادفی وابسته باشد؛ تفاوت Fixture، Stub و Mock را با مثال می‌آموزیم.",
    excerptEn:
      "Good tests should not depend on execution order, live networks or random data. Learn fixtures, stubs and mocks with practical examples.",
    category: "Testing",
    level: "متوسط",
    date: "۱۷ شهریور ۱۴۰۵",
    dateISO: "2026-09-08",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Testing","Fixtures","Mocking","Unit Test","Reliability"],
    content: "گاهی تست‌ها روی سیستم توسعه‌دهنده موفق‌اند اما در CI شکست می‌خورند. یکی از علت‌ها این است که تست به وضعیت محیط، داده باقی‌مانده از تست قبل یا سرویس خارجی وابسته شده است. تست قابل اعتماد باید تا حد امکان مستقل و تکرارپذیر باشد.\n\n## Fixture چیست؟\n\nFixture داده یا محیط آماده‌ای است که تست برای اجرا به آن نیاز دارد؛ مثلاً یک کاربر آزمایشی، یک سفارش یا یک پایگاه داده موقت. Fixture باید مشخص و قابل بازسازی باشد تا نتیجه تست به داده ناشناخته وابسته نشود.\n\n## Stub و Mock چه تفاوتی دارند؟\n\nStub پاسخ از پیش تعیین‌شده‌ای برای یک وابستگی فراهم می‌کند. Mock علاوه بر پاسخ، معمولاً بررسی می‌کند که یک تعامل خاص انجام شده است؛ مثلاً سرویس ایمیل با پارامترهای مورد انتظار فراخوانی شده باشد.\n\nاز Mock کردن همه چیز خودداری کنید. تستی که فقط رفتار Mockها را بررسی کند ممکن است بدون اینکه سیستم واقعی درست کار کند، سبز شود.\n\n## داده تست را پایدار کنید\n\n~~~ts\nconst user = {\n  id: \"user-test-1\",\n  email: \"reader@example.test\",\n  role: \"student\",\n};\n~~~\n\nاز شناسه‌های مشخص و دامنه‌های آزمایشی استفاده کنید. داده تصادفی فقط وقتی مفید است که Seed آن ثابت باشد و علت استفاده روشن باشد.\n\n## تست نباید ترتیب اجرا را فرض کند\n\nهر تست باید داده خودش را بسازد و در پایان پاک‌سازی کند. اجرای تست‌ها به‌صورت موازی را هم در نظر بگیرید؛ دو تست نباید روی یک رکورد مشترک و قابل تغییر رقابت کنند.\n\n## شبکه واقعی را کجا استفاده کنیم؟\n\nدر Unit Test معمولاً وابستگی خارجی را جایگزین می‌کنیم تا منطق کوچک سریع و قابل تکرار بماند. در Integration Test، اتصال به پایگاه داده یا سرویس واقعی آزمایشی ارزش دارد. برای کل مسیر کاربر، E2E را محدود و هدفمند نگه دارید.\n\n## جمع‌بندی\n\nFixture محیط را آماده می‌کند، Stub پاسخ قابل کنترل می‌دهد و Mock تعامل را بررسی می‌کند. استفاده متعادل از آن‌ها تست‌هایی می‌سازد که هم سریع‌اند و هم درباره رفتار واقعی سیستم اطلاعات مفید می‌دهند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای Mock Functions در Vitest](https://vitest.dev/guide/mocking.html)\n- [راهنمای Testing Library](https://testing-library.com/docs/)\n",
  },
  {
    slug: "ai-code-review-evidence-driven-workflow",
    title: "بازبینی کد تولیدشده با AI؛ از اعتماد به خروجی تا بررسی مبتنی بر شواهد",
    titleEn: "Reviewing AI-Generated Code: From Trusting Output to Evidence-Based Verification",
    excerpt:
      "چطور از AI برای تولید و بررسی کد استفاده کنیم بدون اینکه مسئولیت کیفیت را واگذار کنیم؛ با Diff کوچک، تست مستقل و بررسی امنیتی.",
    excerptEn:
      "Use AI to generate and inspect code without outsourcing responsibility for quality, using small diffs, independent tests and security review.",
    category: "هوش مصنوعی و برنامه‌نویسی",
    level: "متوسط تا پیشرفته",
    date: "۱۴ شهریور ۱۴۰۵",
    dateISO: "2026-09-05",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["AI Coding","Code Review","Testing","Git","Developer Workflow"],
    content: "ابزارهای AI می‌توانند در چند دقیقه تغییر بزرگی در یک پروژه ایجاد کنند. همین سرعت جذاب است؛ اما یک تغییر بزرگ و ظاهراً کامل می‌تواند شامل وابستگی غیرضروری، رفتار اشتباه یا نقص امنیتی باشد. معیار استفاده حرفه‌ای از AI تعداد خطوط تولیدشده نیست؛ کیفیت تغییری است که می‌توان آن را توضیح داد و اثبات کرد.\n\n## ابتدا مسئله را محدود کنید\n\nبه‌جای درخواست مبهم «کل پروژه را بهتر کن»، هدف، محدوده فایل‌ها، رفتار مورد انتظار و محدودیت‌ها را مشخص کنید. مسئله کوچک‌تر، بازبینی و تست آسان‌تری دارد.\n\n## Workflow پیشنهادی\n\n~~~text\nتعریف مسئله و معیار پذیرش\n          ↓\nبررسی ساختار و فایل‌های مرتبط\n          ↓\nتغییر کوچک با کمک AI\n          ↓\nبازبینی Diff\n          ↓\nاجرای تست و بررسی دستی\n          ↓\nبررسی امنیت و عملکرد\n          ↓\nCommit قابل بازگشت\n~~~\n\n## چه چیزهایی را در Diff بررسی کنیم؟\n\n- آیا فایل نامرتبط تغییر کرده است؟\n- آیا وابستگی تازه واقعاً لازم است؟\n- آیا کنترل دسترسی فقط در UI انجام شده؟\n- آیا خطاها و حالت‌های مرزی پوشش داده شده‌اند؟\n- آیا داده حساس به مرورگر یا Log نشت می‌کند؟\n- آیا کد جدید با الگوی موجود پروژه سازگار است؟\n\n## تست تولیدشده توسط همان AI کافی است؟\n\nنه به‌تنهایی. اگر یک ابزار هم کد و هم تست را بر اساس برداشت اشتباه از صورت مسئله تولید کند، ممکن است هر دو با هم سبز شوند. معیار پذیرش باید مستقل از پیاده‌سازی تعریف شود و چند سناریوی واقعی را بررسی کند.\n\n## به جای حجم، نتیجه را بسنجید\n\nیک تغییر خوب باید مسئله را حل کند، تست قابل اعتماد داشته باشد و نگهداری آن دشوارتر از قبل نشده باشد. اگر توضیح اینکه چرا کد درست است ممکن نباشد، هنوز برای Merge آماده نیست.\n\n## چک‌لیست نهایی\n\n- هدف تغییر روشن است.\n- Diff کوچک و قابل فهم است.\n- تست‌ها مستقل اجرا شده‌اند.\n- مسیرهای مجوز و امنیت بررسی شده‌اند.\n- نتیجه در محیط واقعی یا Preview ارزیابی شده است.\n- Commit و راه بازگشت مشخص است.\n\n## جمع‌بندی\n\nAI می‌تواند سرعت تولید را بالا ببرد، اما مسئولیت طراحی، بازبینی و انتشار همچنان با توسعه‌دهنده است. بهترین Workflow آن است که AI را در یک چرخه قابل مشاهده و قابل سنجش قرار دهد، نه اینکه خروجی آن را بدون بررسی وارد Production کند.\n\n## برای مطالعه بیشتر\n\n- [راهنمای Code Review در GitHub](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)\n- [راهنمای امنیتی OWASP برای APIها](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)\n",
  },
  {
    slug: "will-ai-replace-programmers",
    title: "آیا AI واقعاً برنامه‌نویس‌ها را جایگزین می‌کند؟",
    titleEn: "Will AI Really Replace Programmers?",
    excerpt:
      "از ابزارهایی که کد می‌نویسند تا مسئولیت خروجی؛ مروری بر اینکه نقش برنامه‌نویس در عصر AI چگونه در حال تغییر است و چه مهارت‌هایی اهمیت می‌یابد.",
    excerptEn:
      "From tools that write code to owning the outcome — a look at how the programmer's role is changing in the AI era and which skills are becoming essential.",
    category: "هوش مصنوعی و برنامه‌نویسی",
    level: "متوسط تا پیشرفته",
    date: "۱۲ شهریور ۱۴۰۵",
    dateISO: "2026-09-03",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["AI", "برنامه‌نویسی", "AI Coding", "Developer", "آینده برنامه‌نویسی"],
    content: `
چند سال پیش اگر می‌گفتیم یک ابزار هوش مصنوعی می‌تواند برایمان یک API بنویسد، یک صفحه وب بسازد یا حتی خطای پروژه را پیدا کند، شاید بیشتر شبیه یک ایده علمی‌تخیلی به نظر می‌رسید.

امروز اما این اتفاق کاملاً عادی شده است.

ابزارهایی مثل Copilot و سایر coding agentها می‌توانند بخشی از فرایند توسعه را از نوشتن کد گرفته تا اجرای تست و بررسی خطا انجام دهند. طبق نظرسنجی Stack Overflow در سال ۲۰۲۵، ۸۴٪ پاسخ‌دهندگان از ابزارهای AI استفاده می‌کنند یا قصد استفاده از آن‌ها را دارند. بااین‌حال، اعتماد به خروجی این ابزارها بسیار کمتر از میزان استفاده از آن‌هاست.

پس سؤال اصلی دیگر این نیست:

«آیا AI می‌تواند کد بنویسد؟»

بلکه سؤال مهم‌تر این است:

«آیا یک برنامه‌نویس می‌تواند کدی را که AI نوشته، بفهمد و مسئولیت آن را بپذیرد؟»

## AI چه چیزی را تغییر داده است؟

هوش مصنوعی بسیاری از کارهای تکراری را سریع‌تر کرده است:

- ساخت کامپوننت‌های اولیه
- نوشتن API
- تولید تست
- توضیح کد
- پیدا کردن بعضی خطاها
- تبدیل کد از یک زبان به زبان دیگر
- تولید SQL
- نوشتن مستندات
- Refactoring اولیه

اما این‌ها الزاماً به معنی حذف برنامه‌نویس نیست.

در واقع نقش برنامه‌نویس در حال تغییر است.

قبلاً بخش بزرگی از زمان توسعه‌دهنده صرف نوشتن کد می‌شد. امروز بخش مهم‌تری از کار به طراحی معماری، تعریف مسئله، بررسی خروجی، تست، امنیت و تصمیم‌گیری فنی منتقل شده است.

## مشکل کجاست؟

AI ممکن است کدی تولید کند که:

- ظاهراً درست است ولی رفتار اشتباه دارد.
- در شرایط خاص خراب می‌شود.
- آسیب‌پذیری امنیتی دارد.
- با معماری پروژه هماهنگ نیست.
- وابستگی غیرضروری اضافه می‌کند.
- مشکل اصلی را پنهان می‌کند.

به همین دلیل «کد تولیدشده» با «کد قابل اعتماد» یکی نیست.

## برنامه‌نویس آینده چه مهارتی دارد؟

برنامه‌نویس آینده الزاماً کسی نیست که سریع‌تر تایپ می‌کند.

او کسی است که می‌تواند:

- مسئله را درست تعریف کند.
- معماری مناسبی انتخاب کند.
- از AI برای سرعت استفاده کند.
- خروجی AI را بررسی کند.
- تست بنویسد.
- امنیت را بررسی کند.
- تصمیم نهایی را خودش بگیرد.

## نتیجه

AI احتمالاً برنامه‌نویسی را حذف نمی‌کند؛ اما برنامه‌نویسی بدون AI را برای بسیاری از پروژه‌ها به روشی کم‌سرعت‌تر تبدیل خواهد کرد.

مهارت مهم آینده فقط «کدنویسی» نیست.

توانایی ساختن، بررسی کردن و مسئولیت‌پذیری نسبت به نرم‌افزار است.
`,
  },
  {
    slug: "why-typescript-became-essential",
    title: "TypeScript چرا به یکی از مهم‌ترین زبان‌های دنیای وب تبدیل شد؟",
    titleEn: "Why Did TypeScript Become One of the Most Important Languages on the Web?",
    excerpt:
      "GitHub در گزارش Octoverse 2025 اعلام کرد TypeScript به پرکاربردترین زبان روی GitHub تبدیل شده است؛ بررسی می‌کنیم این رشد از کجا آمده و چه ربطی به AI دارد.",
    excerptEn:
      "GitHub's Octoverse 2025 report named TypeScript the most-used language on the platform. We look at where that growth came from — and what it has to do with AI.",
    category: "Web Development",
    level: "متوسط",
    date: "۲۹ مرداد ۱۴۰۵",
    dateISO: "2026-08-20",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["TypeScript", "JavaScript", "Frontend", "Web", "توسعه وب"],
    content: `
JavaScript سال‌ها یکی از پایه‌های اصلی وب بوده است؛ اما با بزرگ‌تر شدن پروژه‌ها، مشکل JavaScript خام بیشتر خودش را نشان داد.

پروژه‌های بزرگ‌تر یعنی:

- فایل‌های بیشتر
- تیم‌های بزرگ‌تر
- APIهای پیچیده‌تر
- داده‌های بیشتر
- Refactoring دشوارتر

اینجاست که TypeScript وارد می‌شود.

GitHub در گزارش Octoverse 2025 اعلام کرد TypeScript در آگوست ۲۰۲۵ برای اولین بار از Python و JavaScript عبور کرده و به پرکاربردترین زبان روی GitHub تبدیل شده است. همچنین تعداد مشارکت‌کنندگان TypeScript بیش از یک میلیون نفر افزایش داشته است.

## TypeScript دقیقاً چه چیزی اضافه می‌کند؟

TypeScript در اصل JavaScript به‌علاوه سیستم Type است.

مثلاً:

\`\`\`ts
function add(a: number, b: number) {
    return a + b;
}
\`\`\`

حالا اگر کسی اشتباهاً مقدار متنی وارد کند، ابزارهای توسعه می‌توانند قبل از اجرای برنامه به مشکل اشاره کنند.

این موضوع در پروژه‌های بزرگ اهمیت زیادی دارد.

## چرا AI هم باعث رشد TypeScript شده؟

این قسمت جالب است.

وقتی AI کد تولید می‌کند، داشتن ساختار مشخص و Typeهای دقیق می‌تواند به توسعه‌دهنده و ابزار AI کمک کند که روابط بین بخش‌های مختلف پروژه را بهتر درک کند.

GitHub نیز در تحلیل Octoverse به ارتباط رشد زبان‌های typed با توسعه نرم‌افزار به کمک AI اشاره کرده است.

## آیا JavaScript تمام شده؟

خیر.

JavaScript همچنان بخش عظیمی از اکوسیستم وب را تشکیل می‌دهد.

TypeScript در نهایت به JavaScript تبدیل می‌شود و در مرورگر، چیزی که اجرا می‌شود همچنان JavaScript است.

بنابراین مسئله:

JavaScript در برابر TypeScript

نیست.

بلکه بیشتر:

JavaScript با Type Safety بیشتر

است.

## چه زمانی TypeScript ارزش بیشتری دارد؟

برای پروژه‌های کوچک شاید JavaScript ساده کافی باشد.

اما وقتی پروژه:

- چندین صفحه دارد
- APIهای متعدد دارد
- تیمی توسعه داده می‌شود
- مدل‌های داده زیادی دارد
- قرار است مدت طولانی نگهداری شود

TypeScript می‌تواند ارزش بسیار زیادی داشته باشد.

## نتیجه

رشد TypeScript فقط یک ترند نیست.

بخشی از آن نتیجه طبیعی بزرگ‌تر شدن پروژه‌های وب و نیاز به ساختار بهتر است؛ و بخشی هم با تغییر روش توسعه نرم‌افزار و ورود AI به چرخه توسعه ارتباط دارد.
`,
  },
  {
    slug: "who-is-responsible-for-ai-bugs",
    title: "وقتی AI کد می‌نویسد، چه کسی مسئول باگ است؟",
    titleEn: "When AI Writes the Code, Who Is Responsible for the Bugs?",
    excerpt:
      "وقتی یک AI Agent سیستم احراز هویت می‌سازد و دو هفته بعد حفره‌ای امنیتی پیدا می‌شود، چه کسی مقصر است؟ پاسخ کوتاه: مسئولیت همچنان با انسان و تیم توسعه است.",
    excerptEn:
      "An AI agent builds the auth system and two weeks later a security hole turns up — who is at fault? Short answer: responsibility still belongs to the humans and the development team.",
    category: "مهندسی نرم‌افزار",
    level: "پیشرفته",
    date: "۱۵ مرداد ۱۴۰۵",
    dateISO: "2026-08-06",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["AI Coding", "Bug", "Testing", "Software Engineering", "Code Review"],
    content: `
## مسئله

فرض کنید از یک AI Agent می‌خواهید سیستم احراز هویت بسازد.

Agent کد را می‌نویسد.

برنامه اجرا می‌شود.

همه‌چیز ظاهراً درست است.

اما دو هفته بعد یک کاربر می‌تواند از یک مسیر خاص بدون دسترسی مناسب وارد بخشی از سیستم شود.

چه کسی مقصر است؟

AI؟

توسعه‌دهنده؟

شرکت؟

پاسخ ساده است:

مسئولیت نرم‌افزار همچنان با انسان و تیم توسعه است.

## چرا تست مهم‌تر شده؟

هرچه تولید کد سریع‌تر شود، امکان تولید کد اشتباه هم بیشتر می‌شود.

اگر AI بتواند در چند دقیقه صدها خط کد تولید کند، بررسی نکردن آن کد می‌تواند خطرناک باشد.

به همین دلیل تست باید بخشی از فرایند تولید باشد، نه مرحله‌ای که در پایان پروژه به آن فکر کنیم.

پژوهش‌های منتشرشده در سپتامبر ۲۰۲۶ نیز روی نقش تست در چرخه‌های توسعه مبتنی بر LLM و Agentها تمرکز کرده‌اند و تأکید می‌کنند صرفاً «سبز شدن تست‌ها» به معنی درست بودن کامل رفتار نرم‌افزار نیست.

## یک Workflow بهتر

برای استفاده حرفه‌ای از AI می‌توان این چرخه را داشت:

\`\`\`text
Problem
↓
Specification
↓
AI Implementation
↓
Tests
↓
Run
↓
Review
↓
Security Check
↓
Deploy
\`\`\`

نه اینکه:

\`\`\`text
Prompt → Copy → Deploy
\`\`\`

## تست فقط برای پیدا کردن Bug نیست

تست خوب یک قرارداد برای رفتار سیستم است.

مثلاً اگر Login قرار است:

- username معتبر قبول کند
- password اشتباه را رد کند
- کاربر بدون دسترسی را وارد پنل نکند

همه این رفتارها باید قابل آزمایش باشند.

## AI را به جای Programmer قرار ندهید

بهتر است AI را مانند یک توسعه‌دهنده بسیار سریع اما نیازمند Review در نظر بگیریم.

AI می‌تواند:

- پیشنهاد بدهد
- کد بنویسد
- خطا را بررسی کند
- تست تولید کند
- توضیح بدهد

اما انسان باید:

- تصمیم بگیرد
- Review کند
- تست را اعتبارسنجی کند
- ریسک را بسنجد
- مسئولیت نتیجه را بپذیرد

## نتیجه

هرچه ابزارهای AI قدرتمندتر می‌شوند، مهارت‌هایی مثل Testing، Debugging و Code Review کم‌اهمیت‌تر نمی‌شوند.

اتفاقاً مهم‌تر می‌شوند.
`,
  },
  {
    slug: "from-idea-to-real-website",
    title: "از یک ایده تا یک وب‌سایت واقعی؛ چرا ساخت پروژه از یادگیری کد مهم‌تر است؟",
    titleEn: "From an Idea to a Real Website: Why Building Matters More Than Just Learning Code",
    excerpt:
      "چرا ماه‌ها فقط آموزش دیدن کافی نیست و ساختن پروژه‌ی واقعی، مهم‌ترین معلم برنامه‌نویسی است؛ از Authentication و Database تا Deployment.",
    excerptEn:
      "Why months of tutorials alone are never enough — and why building a real project, from authentication and databases to deployment, is the most important teacher in programming.",
    category: "مسیر برنامه‌نویسی",
    level: "همه سطوح",
    date: "۱ مرداد ۱۴۰۵",
    dateISO: "2026-07-23",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["پروژه", "یادگیری برنامه‌نویسی", "Portfolio", "Full Stack"],
    content: `
## یادگیری بدون ساختن

یکی از بزرگ‌ترین اشتباهات برنامه‌نویسان تازه‌کار این است که ماه‌ها فقط آموزش می‌بینند.

HTML یاد می‌گیرند.

CSS یاد می‌گیرند.

JavaScript یاد می‌گیرند.

بعد Python.

بعد یک Framework دیگر.

اما وقتی از آن‌ها می‌خواهی یک پروژه واقعی بسازند، نمی‌دانند از کجا شروع کنند.

مشکل کمبود اطلاعات نیست.

مشکل نبود تجربه حل مسئله است.

## پروژه واقعی چه چیزی یاد می‌دهد؟

وقتی یک وب‌سایت واقعی می‌سازی، ناگهان با مسائلی مواجه می‌شوی که در آموزش‌های ساده کمتر دیده می‌شوند:

- Authentication
- Database
- File Upload
- API
- Permissions
- Error Handling
- Responsive Design
- Security
- Deployment
- Git
- Performance

این‌ها همان چیزهایی هستند که یک پروژه را از یک Demo ساده جدا می‌کنند.

## پروژه خوب چه ویژگی دارد؟

لازم نیست پروژه عظیم باشد.

یک پروژه خوب باید:

یک مشکل مشخص را حل کند.

مثلاً:

- سیستم مدیریت مدرسه
- فروشگاه
- سیستم مدیریت پروژه
- وبلاگ
- داشبورد
- سیستم رزرو
- ابزار آموزشی

## پروژه را چگونه شروع کنیم؟

اول Feature List بنویسید.

مثلاً:

\`\`\`text
Authentication
Users
Dashboard
Posts
Comments
Admin
Search
Database
\`\`\`

بعد آن را به بخش‌های کوچک‌تر تقسیم کنید.

## چرا Portfolio اهمیت دارد؟

گفتن:

«من Python بلدم»

خیلی ضعیف‌تر از این است:

«با Python یک سیستم واقعی ساخته‌ام که Authentication، Database، API و پنل مدیریتی دارد.»

پروژه نشان می‌دهد که فقط Syntax زبان را نمی‌دانید؛ بلکه می‌توانید مسئله حل کنید.

## نتیجه

بهترین راه یادگیری برنامه‌نویسی این نیست که منتظر باشید همه‌چیز را بلد شوید.

پروژه را شروع کنید، و هنگام ساختن چیزهایی را که نمی‌دانید یاد بگیرید.
`,
  },
  {
    slug: "git-version-control-for-serious-projects",
    title: "Git فقط برای ذخیره کد نیست؛ چرا هر پروژه جدی به Version Control نیاز دارد؟",
    titleEn: "Git Isn't Just for Saving Code: Why Every Serious Project Needs Version Control",
    excerpt:
      "Commit، Branch و GitHub؛ چرا Version Control بخش اساسی Workflow حرفه‌ای توسعه نرم‌افزار است، نه فقط ابزاری برای برگرداندن فایل قبلی.",
    excerptEn:
      "Commits, branches and GitHub — why version control is a core part of a professional software workflow, not just a tool for restoring yesterday's file.",
    category: "ابزارهای توسعه",
    level: "متوسط",
    date: "۱۸ تیر ۱۴۰۵",
    dateISO: "2026-07-09",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Git", "GitHub", "Version Control", "Software Development"],
    content: `
## تصور کنید Git ندارید

پروژه را تغییر می‌دهید.

یک قابلیت جدید اضافه می‌کنید.

بعد همه‌چیز خراب می‌شود.

حالا باید بفهمید چه چیزی تغییر کرده است.

اگر Git نداشته باشید، کار سخت می‌شود.

با Git می‌توانید تاریخچه پروژه را داشته باشید.

## Commit چیست؟

Commit را می‌توان یک Snapshot از وضعیت پروژه در یک لحظه خاص دانست.

مثلاً:

\`\`\`text
Initial project
↓
Add authentication
↓
Fix dashboard
↓
Add notifications
↓
Security improvements
\`\`\`

اگر تغییر جدید خراب شد، می‌توان بررسی کرد چه چیزی تغییر کرده است.

## GitHub چه تفاوتی دارد؟

Git ابزار Version Control است.

GitHub یک پلتفرم برای میزبانی و همکاری روی Repositoryهای Git است.

GitHub علاوه بر ذخیره کد، امکاناتی مانند:

- Pull Request
- Issues
- Code Review
- Actions
- Collaboration

را فراهم می‌کند.

گزارش Octoverse 2025 نشان می‌دهد GitHub همچنان با رشد بسیار زیاد جامعه توسعه‌دهندگان روبه‌رو بوده و بیش از ۱۸۰ میلیون توسعه‌دهنده روی این پلتفرم فعالیت داشته‌اند.

## Commit خوب چگونه است؟

بد:

\`\`\`text
update
fix
changes
final
final2
\`\`\`

بهتر:

\`\`\`text
Add authentication middleware
Fix dashboard authorization
Add teacher material permissions
\`\`\`

پیام Commit باید توضیح دهد چه تغییری انجام شده است.

## نتیجه

Git فقط یک ابزار برای «برگرداندن فایل قبلی» نیست.

یک بخش اساسی از Workflow حرفه‌ای توسعه نرم‌افزار است.
`,
  },
  {
    slug: "web-security-from-day-one",
    title: "امنیت وب را نباید بعد از ساخت سایت شروع کرد",
    titleEn: "Web Security Must Start Before the Site Is Built",
    excerpt:
      "امنیت یک Feature نیست؛ یک Property برای کل سیستم است. چرا باید از طراحی سیستم وارد پروژه شود، نه بعد از ساخت سایت.",
    excerptEn:
      "Security is not a feature; it is a property of the whole system. Why it has to enter the project at design time — not after the site is finished.",
    category: "امنیت",
    level: "متوسط تا پیشرفته",
    date: "۴ تیر ۱۴۰۵",
    dateISO: "2026-06-25",
    readingTime: "۹ دقیقه مطالعه",
    tags: ["Web Security", "Authentication", "Authorization", "API", "Backend"],
    content: `
## یک اشتباه رایج

بعضی توسعه‌دهندگان ابتدا کل سایت را می‌سازند و در آخر می‌گویند:

«حالا امنیتش را درست کنیم.»

این رویکرد خطرناک است.

امنیت باید از طراحی سیستم وارد پروژه شود.

## Authentication با Authorization فرق دارد

این دو اصطلاح اغلب با هم اشتباه گرفته می‌شوند.

Authentication:

«تو چه کسی هستی؟»

Authorization:

«تو اجازه انجام چه کاری را داری؟»

مثلاً یک کاربر ممکن است وارد سیستم شده باشد، اما اجازه ورود به پنل مدیریت را نداشته باشد.

## Route Protection

یکی از مهم‌ترین قسمت‌های Backend این است که صرفاً مخفی کردن یک دکمه را به‌عنوان امنیت در نظر نگیریم.

مثلاً:

\`\`\`text
Admin Button → Hidden
\`\`\`

امنیت واقعی نیست.

کاربر ممکن است مستقیماً Endpoint را درخواست کند.

پس Backend باید خودش Permission را بررسی کند.

## اصل مهم

هر درخواست حساس باید دوباره بررسی شود.

مثلاً:

\`\`\`text
Request
↓
Authenticated?
↓
Authorized?
↓
Validate Input
↓
Perform Action
\`\`\`

## موضوع داغ ۲۰۲۶: امنیت Agentها

با افزایش استفاده از coding agentها، امنیت فقط درباره برنامه‌ای که می‌سازیم نیست.

خود ابزارهای Agent، MCP Serverها، Skillها و تنظیمات آن‌ها نیز می‌توانند سطح حمله ایجاد کنند.

یک مطالعه منتشرشده در سپتامبر ۲۰۲۶ روی هزاران Repository نشان داده که بخشی از پیکربندی‌های Agent دارای مشکلات امنیتی قابل تشخیص هستند، از جمله MCPهای بدون نسخه Pin‌شده و مجوزهای اجرای بیش از حد گسترده.

## نتیجه

امنیت یک Feature نیست.

یک Property برای کل سیستم است.

هرچه پروژه بزرگ‌تر می‌شود، Authentication، Authorization، Validation و Logging اهمیت بیشتری پیدا می‌کنند.
`,
  },
  {
    slug: "flask-vs-fastapi-choosing-backend",
    title: "Flask یا FastAPI؟ انتخاب Backend مناسب برای پروژه واقعی",
    titleEn: "Flask or FastAPI? Choosing the Right Backend for a Real Project",
    excerpt:
      "Flask یا FastAPI؟ مقایسه‌ای منصفانه برای انتخاب Backend مناسب پروژه‌ی واقعی؛ از انعطاف معماری تا مستندسازی خودکار API.",
    excerptEn:
      "Flask or FastAPI? A fair comparison for choosing the right backend for a real project — from architectural flexibility to automatic API documentation.",
    category: "Backend",
    level: "متوسط",
    date: "۲۱ خرداد ۱۴۰۵",
    dateISO: "2026-06-11",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Python", "Flask", "FastAPI", "Backend", "API"],
    content: `
## Flask

Flask یک Framework سبک و انعطاف‌پذیر برای Python است.

یکی از نقاط قوت آن این است که توسعه‌دهنده آزادی زیادی در معماری پروژه دارد.

برای پروژه‌هایی که می‌خواهیم ساختار آن‌ها را خودمان طراحی کنیم، این انعطاف بسیار ارزشمند است.

## FastAPI

FastAPI با تمرکز جدی روی ساخت APIهای مدرن Python طراحی شده است.

Type Hintها در آن نقش مهمی دارند و مستندسازی API نیز می‌تواند به شکل خودکار تولید شود.

## کدام بهتر است؟

پاسخ مطلق وجود ندارد.

برای پروژه‌ای که:

- API محور است
- Type Hint اهمیت زیادی دارد
- مستندسازی API مهم است

FastAPI انتخاب جذابی است.

برای پروژه‌ای که:

- ساختار سفارشی دارد
- Server-rendered pages دارد
- کنترل مستقیم بیشتری روی اجزا می‌خواهید

Flask می‌تواند انتخاب بسیار خوبی باشد.

## مهم‌تر از Framework

یک اشتباه رایج این است که توسعه‌دهنده فکر کند انتخاب Framework مهم‌ترین تصمیم پروژه است.

معمولاً این‌طور نیست.

Architecture، Database Design، Security و Maintainability اهمیت بیشتری دارند.

یک پروژه بدساخت با بهترین Framework هم بد می‌ماند.

## نتیجه

Framework را بر اساس پروژه انتخاب کنید، نه بر اساس اینکه کدام Framework «ترندتر» است.
`,
  },
  {
    slug: "why-debugging-matters",
    title: "چرا Debugging یکی از مهم‌ترین مهارت‌های یک برنامه‌نویس است؟",
    titleEn: "Why Debugging Is One of a Programmer's Most Important Skills",
    excerpt:
      "همه پروژه‌ها Bug دارند؛ تفاوت حرفه‌ای‌ها در نحوه‌ی برخورد با Bug است. از خواندن خطا تا بازتولید و ایزوله‌کردن مسئله.",
    excerptEn:
      "Every project has bugs; professionals differ in how they deal with them. From reading the error to reproducing and isolating the problem.",
    category: "مهارت‌های برنامه‌نویسی",
    level: "متوسط",
    date: "۷ خرداد ۱۴۰۵",
    dateISO: "2026-05-28",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Debugging", "Error", "Programming", "Problem Solving"],
    content: `
## برنامه‌نویس حرفه‌ای کسی نیست که Bug ندارد

همه پروژه‌ها Bug دارند.

تفاوت برنامه‌نویس حرفه‌ای با تازه‌کار بیشتر در نحوه برخورد با Bug مشخص می‌شود.

## روش اشتباه

وقتی برنامه خراب می‌شود:

\`\`\`text
Change random code
↓
Run
↓
Still broken
↓
Change another thing
↓
Break something else
\`\`\`

این روش معمولاً مشکل را بزرگ‌تر می‌کند.

## روش بهتر

اول:

خطا را بخوان.

نه فقط آخرین خط را.

پیغام خطا معمولاً اطلاعات ارزشمندی دارد:

- File
- Line
- Function
- Exception
- Context

## خطا را بازتولید کنید

اگر نمی‌توانیم Bug را دوباره ایجاد کنیم، بررسی آن بسیار سخت‌تر می‌شود.

پس اول:

Reproduce

بعد:

Isolate

بعد:

Understand

و در نهایت:

Fix

## AI در Debugging

AI می‌تواند در تحلیل Stack Trace بسیار مفید باشد.

اما بهتر است به‌جای:

«این کد خراب است، درستش کن»

اطلاعات بیشتری بدهیم:

\`\`\`text
Expected: ...
Actual: ...
Error: ...
Steps to reproduce: ...
Relevant code: ...
\`\`\`

هرچه مسئله دقیق‌تر تعریف شود، احتمال رسیدن به پاسخ مفید بیشتر می‌شود.

## نتیجه

Debugging فقط پیدا کردن خط اشتباه نیست.

یک مهارت حل مسئله است.

و با بزرگ‌تر شدن پروژه‌ها، ارزش آن بیشتر می‌شود.
`,
  },
  {
    slug: "speed-without-quality-is-dangerous",
    title: "چرا سرعت توسعه بدون کیفیت می‌تواند خطرناک باشد؟",
    titleEn: "Why Development Speed Without Quality Can Be Dangerous",
    excerpt:
      "سرعت اولیه ممکن است هزینه‌ی آینده را افزایش دهد؛ درباره Technical Debt و پیوند سرعت تولید کد با کیفیت و امنیت.",
    excerptEn:
      "Early speed can raise tomorrow's costs — on technical debt and the link between code-production speed, quality and security.",
    category: "مهندسی نرم‌افزار",
    level: "پیشرفته",
    date: "۲۴ اردیبهشت ۱۴۰۵",
    dateISO: "2026-05-14",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Software Quality", "AI", "Technical Debt", "Development"],
    content: `
## سرعت همیشه خوب نیست

فرض کنید تیمی می‌تواند در یک هفته قابلیت‌هایی را بسازد که قبلاً یک ماه زمان می‌برد.

عالی است.

اما اگر تعداد Bugها هم چهار برابر شود چه؟

اگر نگهداری پروژه سخت شود چه؟

اگر امنیت کاهش پیدا کند چه؟

آن‌وقت سرعت اولیه ممکن است هزینه آینده را افزایش دهد.

## AI این مسئله را جدی‌تر کرده

ابزارهای AI می‌توانند حجم تولید کد را افزایش دهند.

Stack Overflow در ۲۰۲۵ گزارش کرده که استفاده از AI در توسعه بسیار گسترده شده، اما اعتماد به دقت خروجی‌ها همچنان مسئله مهمی است.

مطالعات و گزارش‌های جدید ۲۰۲۶ نیز به شکاف میان سرعت تولید کد و کنترل کیفیت و امنیت آن اشاره کرده‌اند.

## Technical Debt

وقتی برای سرعت، راه‌حل‌های موقتی و ضعیف را وارد پروژه می‌کنیم، Technical Debt ایجاد می‌شود.

مثلاً:

\`\`\`text
فعلاً این کد را سریع بنویس
بعداً تمیزش می‌کنیم
\`\`\`

مشکل این است که «بعداً» خیلی وقت‌ها هیچ‌وقت نمی‌رسد.

## راه‌حل چیست؟

سرعت را حذف نکنیم.

بلکه سرعت را با کنترل همراه کنیم:

Sustainable Development

## نتیجه

هدف توسعه‌دهنده حرفه‌ای این نیست که بیشترین کد را در کمترین زمان بنویسد.

هدف این است که بیشترین ارزش قابل اعتماد را با کمترین هزینه بلندمدت ایجاد کند.
`,
  },
  {
    slug: "future-programmer-skills",
    title: "برنامه‌نویس آینده چه مهارت‌هایی باید داشته باشد؟",
    titleEn: "What Skills Will the Programmer of the Future Need?",
    excerpt:
      "از یادگیری عمیق یک زبان تا امنیت و همکاری با AI؛ مهارت‌هایی که برنامه‌نویس آینده به آن‌ها نیاز دارد و با تغییر Frameworkها ارزش خود را حفظ می‌کنند.",
    excerptEn:
      "From deeply learning one language to security and collaborating with AI — the skills that keep a future programmer valuable no matter which frameworks come and go.",
    category: "آینده برنامه‌نویسی",
    level: "همه سطوح",
    date: "۱۰ اردیبهشت ۱۴۰۵",
    dateISO: "2026-04-30",
    readingTime: "۹ دقیقه مطالعه",
    tags: ["Future of Programming", "AI", "Full Stack", "Career", "Developer"],
    content: `
## دنیای برنامه‌نویسی در حال تغییر است

امروز یادگیری برنامه‌نویسی فقط یادگیری Syntax یک زبان نیست.

توسعه‌دهنده باید بتواند بین چند دنیای مختلف حرکت کند:

- Frontend
- Backend
- Database
- Git
- Cloud
- Security
- AI
- Testing
- Architecture

## ۱. یک زبان را عمیق یاد بگیرید

لازم نیست ده زبان بلد باشید.

یک زبان را آن‌قدر خوب یاد بگیرید که بتوانید با آن مسئله حل کنید.

Python برای Backend، Automation و AI بسیار قدرتمند است.

JavaScript/TypeScript نیز ستون مهم اکوسیستم وب هستند.

طبق داده‌های GitHub، Python همچنان رشد بسیار زیادی در حوزه AI و Data دارد و TypeScript نیز در سال ۲۰۲۵ به رتبه اول استفاده در GitHub رسید.

## ۲. فقط Framework یاد نگیرید

اگر فقط مثلاً یک Framework را بلد باشید، با تغییر نسخه یا تکنولوژی ممکن است بخش بزرگی از دانشتان بلااستفاده شود.

اما اگر HTTP، Database، Authentication، Networking و Architecture را بفهمید، یادگیری Framework جدید بسیار آسان‌تر می‌شود.

## ۳. AI را ابزار بدانید

برنامه‌نویس آینده باید بلد باشد با AI کار کند.

اما نه به این معنی که هر خروجی AI را قبول کند.

بلکه:

\`\`\`text
Prompt
↓
Generate
↓
Review
↓
Test
↓
Improve
\`\`\`

## ۴. امنیت

با افزایش Agentها و سیستم‌های AI، امنیت اهمیت بیشتری پیدا می‌کند.

امنیت دیگر فقط موضوع متخصص امنیت نیست.

هر Full-Stack Developer باید حداقل اصول:

- Authentication
- Authorization
- Input Validation
- Secrets
- API Security
- Dependency Security

را بداند.

## ۵. ارتباط و مستندسازی

توانایی توضیح دادن یک سیستم به اندازه ساختن آن مهم است.

کدی که فقط سازنده‌اش می‌فهمد، در پروژه بزرگ یک مشکل است.

## آینده چیست؟

احتمالاً توسعه نرم‌افزار به سمت همکاری نزدیک‌تر انسان و AI حرکت می‌کند.

AI بخش بیشتری از کارهای تکراری را انجام می‌دهد و انسان بیشتر روی:

- تصمیم‌گیری
- معماری
- محصول
- اعتبارسنجی
- امنیت
- حل مسائل پیچیده

تمرکز می‌کند.

## نتیجه

برنامه‌نویس آینده لزوماً کسی نیست که بیشترین Syntax را حفظ کرده باشد.

او کسی است که می‌تواند:

مسئله را بفهمد → راه‌حل طراحی کند → با ابزارهای مختلف آن را بسازد → خروجی را آزمایش کند → و مسئولیت نتیجه را بپذیرد.

این مهارت‌ها با تغییر Frameworkها هم ارزش خودشان را حفظ می‌کنند.
`,
  },
  {
    slug: "prompt-engineering-for-developers",
    title: "مهندسی پرامپت برای برنامه‌نویس‌ها؛ چگونه از AI کد بهتر بگیریم؟",
    titleEn: "Prompt Engineering for Developers: How to Get Better Code from AI",
    excerpt:
      "چرا یک پرامپت مبهم به کد بی‌کیفیت می‌رسد و یک پرامپت حرفه‌ای چگونه خروجی قابل بررسی می‌سازد؛ اجزای پرامپت اثربخش، نقش Context و روش بررسی کد تولیدشده با AI.",
    excerptEn:
      "Why a vague prompt produces low-quality code and how a professional one yields reviewable output — the parts of an effective prompt, the role of context, and how to review AI-generated code.",
    category: "هوش مصنوعی",
    level: "متوسط تا پیشرفته",
    date: "۲۷ فروردین ۱۴۰۵",
    dateISO: "2026-04-16",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["AI", "Prompt Engineering", "AI Coding", "Workflow"],
    content: `
هوش مصنوعی می‌تواند در چند ثانیه کدی تولید کند که نوشتن آن برای یک برنامه‌نویس زمان زیادی می‌برد. اما کیفیت این کد به یک عامل مهم وابسته است: نحوه تعریف مسئله.

دو نفر ممکن است از یک مدل هوش مصنوعی استفاده کنند، اما یکی کدی مرتب، قابل تست و هماهنگ با پروژه دریافت کند و دیگری با ده‌ها خطای جدید روبه‌رو شود. تفاوت اغلب در پرامپت، اطلاعاتی که ارائه شده و نحوه بررسی نتیجه است.

مهندسی پرامپت برای برنامه‌نویس‌ها یعنی یاد بگیریم چگونه مسئله را دقیق به AI منتقل کنیم تا خروجی آن قابل استفاده‌تر، قابل بررسی‌تر و نزدیک‌تر به نیاز پروژه باشد.

## ۱. چرا پرامپت‌های مبهم نتیجه ضعیفی دارند؟

فرض کنید به یک Agent بگوییم:

«برای من یک سیستم لاگین بساز.»

این درخواست مشخص نمی‌کند:

- پروژه با چه زبان و Frameworkی نوشته شده است؟
- ساختار فایل‌ها چگونه است؟
- کاربران چه نقش‌هایی دارند؟
- روش احراز هویت چیست؟
- چه شرایطی باید تست شود؟
- آیا اجازه تغییر فایل‌های دیگر را دارد؟

در نتیجه، Agent ممکن است چیزی بسازد که از نظر خودش درست است، اما با معماری پروژه ما سازگار نباشد.

## ۲. اجزای یک پرامپت حرفه‌ای

یک پرامپت مناسب برای کار برنامه‌نویسی بهتر است شامل این بخش‌ها باشد:

- نقش و هدف
- زمینه پروژه
- نیازمندی‌ها
- محدودیت‌ها
- شرایط پذیرش
- روش گزارش

## ۳. مثال یک پرامپت ضعیف و حرفه‌ای

پرامپت ضعیف:

\`Fix my login page.\`

پرامپت حرفه‌ای:

\`\`\`text
You are working on an existing Flask application.

Goal:
Fix the login flow without changing unrelated features.

Requirements:
1. Preserve the existing UI and styling.
2. Support the current user roles.
3. Show a clear error when credentials are invalid.
4. Do not clear the password field after an error.
5. Keep the existing database schema unless a change is essential.
6. Inspect the relevant files before editing.
7. Run appropriate tests and report all modified files.

Do not rewrite the project or replace the current authentication system.
\`\`\`

پرامپت دوم فقط طولانی‌تر نیست؛ اطلاعاتی دارد که احتمال تصمیم‌های اشتباه را کاهش می‌دهد.

## ۴. Context مهم‌تر از تعداد کلمات است

اگر Agent نداند یک پروژه چگونه سازمان‌دهی شده، ممکن است فایل جدیدی بسازد که با ساختار قبلی هماهنگ نیست.

به‌جای فرستادن کل پروژه بدون توضیح، بهتر است ابتدا بخش‌های مرتبط را مشخص کنیم.

## ۵. خروجی AI را چگونه بررسی کنیم؟

هیچ پرامپتی تضمین نمی‌کند کد تولیدشده بدون خطا باشد.

بعد از دریافت کد باید:

- تغییرات را بررسی کنیم.
- تست‌های مربوط به قابلیت را اجرا کنیم.
- رفتارهای خطا را آزمایش کنیم.
- امنیت و مجوزهای دسترسی را بررسی کنیم.
- مطمئن شویم قابلیت‌های قبلی خراب نشده‌اند.

## جمع‌بندی

پرامپت‌نویسی حرفه‌ای جایگزین دانش برنامه‌نویسی نیست؛ بلکه راهی برای استفاده بهتر از آن دانش در همکاری با AI است. هرچه مسئله دقیق‌تر تعریف شود، احتمال دریافت راه‌حل سازگار با پروژه بیشتر می‌شود.
`,
  },
  {
    slug: "coding-agent-vs-chatbot",
    title: "Coding Agent چیست و چه تفاوتی با چت‌بات معمولی دارد؟",
    titleEn: "What Is a Coding Agent and How Does It Differ from a Regular Chatbot?",
    excerpt:
      "از دستیار متنی تا همکاری فعال در پروژه؛ مروری بر تفاوت Coding Agent و چت‌بات معمولی، چرخه‌ی کار Agentها، مزایا، خطرها و اصول استفاده‌ی حرفه‌ای از آن‌ها.",
    excerptEn:
      "From a text assistant to an active collaborator in your project — how coding agents differ from chatbots, how their work cycle runs, their benefits and risks, and the principles of using them professionally.",
    category: "AI Agents",
    level: "متوسط",
    date: "۱۳ فروردین ۱۴۰۵",
    dateISO: "2026-04-02",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["AI Agents", "AI", "Developer", "Automation"],
    content: `
تا چند سال پیش، بیشتر ابزارهای هوش مصنوعی برنامه‌نویسی در نقش یک دستیار متنی فعالیت می‌کردند. توسعه‌دهنده سؤال می‌پرسید، کد دریافت می‌کرد و خودش آن را در پروژه قرار می‌داد.

امروزه Coding Agentها می‌توانند در محیط پروژه کار کنند، فایل‌ها را بخوانند، تغییر دهند، فرمان اجرا کنند و نتیجه را بررسی کنند. این تغییر، شیوه همکاری برنامه‌نویس و هوش مصنوعی را دگرگون کرده است.

## ۱. چت‌بات معمولی چه می‌کند؟

در حالت معمول:

\`Developer → Prompt → AI → Code suggestion\`

توسعه‌دهنده مسئول انتقال کد به پروژه، اجرای آن و اصلاح خطاهاست.

## ۲. Coding Agent چگونه کار می‌کند؟

یک Agent برنامه‌نویسی معمولاً چرخه‌ای شبیه این دارد:

\`\`\`text
Understand task
      ↓
Inspect project
      ↓
Plan changes
      ↓
Edit files
      ↓
Run commands or tests
      ↓
Review results
      ↓
Improve or report
\`\`\`

قابلیت هر Agent متفاوت است و ممکن است اجرای فرمان یا تغییر فایل به تأیید کاربر نیاز داشته باشد.

## ۳. مزایای Agentها

- بررسی چند فایل
- انجام کارهای چندمرحله‌ای
- کمک به Debugging
- اجرای تست
- تحلیل ارتباط میان بخش‌های پروژه

## ۴. خطر اصلی چیست؟

Agent ممکن است با هدف انجام یک وظیفه، تغییراتی فراتر از نیاز ایجاد کند.

به همین دلیل دستورهای زیر اهمیت دارند:

\`\`\`text
Preserve unrelated functionality.
Inspect before editing.
Make the smallest necessary changes.
Do not rewrite existing modules without justification.
\`\`\`

## ۵. چگونه حرفه‌ای از Agent استفاده کنیم؟

کار بزرگ را به وظایف کوچک تبدیل کنید.

به‌جای:

«کل پنل مدیریت را حرفه‌ای کن.»

بگویید:

«ابتدا فقط منطق احراز هویت Routeهای پنل مدیریت را بررسی کن. هنوز هیچ فایلی را تغییر نده. مشکلات امنیتی را گزارش کن و برای هر مشکل راه‌حل مشخص پیشنهاد بده.»

## جمع‌بندی

Coding Agent یک ابزار قدرتمند برای همکاری در توسعه نرم‌افزار است، اما نباید آن را جایگزین کامل مهندسی نرم‌افزار دانست.
`,
  },
  {
    slug: "what-is-mcp-protocol",
    title: "MCP چیست و چرا در حال تغییر شیوه کار ابزارهای هوش مصنوعی است؟",
    titleEn: "What Is MCP and Why Is It Changing How AI Tools Work?",
    excerpt:
      "MCP یا Model Context Protocol روش استاندارد اتصال مدل‌ها و Agentها به ابزارها و منابع بیرونی است؛ در این نوشته با معماری، کاربردها و نکات امنیتی آن آشنا می‌شویم.",
    excerptEn:
      "MCP — the Model Context Protocol — is the standard way to connect models and agents to external tools and resources. A look at its architecture, use cases and security considerations.",
    category: "AI Infrastructure",
    level: "متوسط تا پیشرفته",
    date: "۲۸ اسفند ۱۴۰۴",
    dateISO: "2026-03-19",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["MCP", "AI Infrastructure", "AI Agents", "Integration"],
    content: `
یک مدل هوش مصنوعی به‌تنهایی فقط بر اساس ورودی و توانایی‌هایش پاسخ تولید می‌کند. اما برای انجام کارهای واقعی، گاهی باید به ابزارهای بیرونی متصل شود؛ مثلاً فایل‌ها را بخواند، با GitHub کار کند یا از یک سرویس اطلاعات بگیرد.

MCP یا Model Context Protocol روشی استاندارد برای ارتباط مدل‌ها و Agentها با ابزارها و منابع خارجی است.

## ۱. MCP چه مشکلی را حل می‌کند؟

قبل از وجود پروتکل‌های استاندارد، هر ابزار ممکن بود روش مخصوص خود را برای اتصال به مدل‌ها داشته باشد.

MCP تلاش می‌کند یک قرارداد مشترک برای معرفی و استفاده از ابزارها فراهم کند.

## ۲. اجزای اصلی

\`\`\`text
AI Application / Host
        ↓
MCP Client
        ↓
MCP Server
        ↓
External System
\`\`\`

## ۳. ابزار، منبع و قابلیت چیست؟

یک MCP Server می‌تواند ابزارهایی ارائه کند که Agent از آن‌ها استفاده کند. همچنین ممکن است منابعی برای خواندن اطلاعات یا الگوهایی برای تعامل بهتر فراهم کند.

## ۴. امنیت در MCP

قبل از استفاده باید بررسی شود:

- چه ابزارهایی در دسترس‌اند؟
- هر ابزار چه مجوزهایی دارد؟
- آیا اطلاعات حساس به سرویس ارسال می‌شود؟
- آیا ابزار می‌تواند فایل‌ها را تغییر دهد؟
- آیا اجرای عملیات نیازمند تأیید است؟
- آیا منبع ابزار قابل اعتماد است؟

## ۵. کاربرد واقعی

یک Server مربوط به GitHub می‌تواند در صورت پشتیبانی، امکان خواندن Issueها یا بررسی Pull Requestها را فراهم کند.

## جمع‌بندی

MCP یک استاندارد برای ارتباط مدل‌ها و Agentها با ابزارهای خارجی است؛ اما استفاده امن از آن نیازمند کنترل مجوزها، بررسی منابع و محدود کردن دسترسی‌هاست.
`,
  },
  {
    slug: "does-more-code-mean-faster-development",
    title: "آیا تولید کد بیشتر با AI واقعاً یعنی توسعه سریع‌تر؟",
    titleEn: "Does Generating More Code with AI Actually Mean Faster Development?",
    excerpt:
      "خط کد بیشتر به‌خودی‌خود یعنی پیشرفت بیشتر؟ مروری بر تفاوت سرعت ظاهری و سرعت واقعی، بدهی فنی و معیارهایی که برای سنجش توسعه‌ی سریع و قابل اعتماد مهم‌ترند.",
    excerptEn:
      "Is more code automatically more progress? A look at the difference between apparent and real speed, technical debt, and the metrics that matter for fast, trustworthy development.",
    category: "AI و کیفیت",
    level: "متوسط",
    date: "۱۴ اسفند ۱۴۰۴",
    dateISO: "2026-03-05",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["AI", "کیفیت نرم‌افزار", "Technical Debt", "Developer"],
    content: `
تعداد خطوط کد معیار مناسبی برای سنجش ارزش نرم‌افزار نیست. کد بیشتر ممکن است قابلیت بیشتری ایجاد کند، اما می‌تواند پیچیدگی، خطا و هزینه نگهداری را هم افزایش دهد.

## ۱. سرعت ظاهری و سرعت واقعی

سرعت ظاهری یعنی قابلیت چقدر سریع تولید شده است.

سرعت واقعی یعنی قابلیت چقدر سریع به شکل قابل اعتماد، قابل نگهداری و آماده استفاده تحویل داده شده است.

## ۲. Technical Debt چیست؟

بدهی فنی زمانی ایجاد می‌شود که برای رسیدن سریع‌تر به نتیجه، راه‌حل‌هایی انتخاب کنیم که در آینده هزینه بیشتری به پروژه تحمیل می‌کنند.

نمونه‌ها:

- تکرار کد
- نبود تست
- معماری نامنظم
- وابستگی‌های غیرضروری
- نادیده گرفتن خطاها
- راه‌حل‌های موقتی

## ۳. چگونه سرعت را با کیفیت متعادل کنیم؟

\`\`\`text
Small task
   ↓
Implementation
   ↓
Focused tests
   ↓
Code review
   ↓
Integration
\`\`\`

## ۴. چه معیارهایی مهم‌ترند؟

- زمان تحویل قابلیت قابل استفاده
- تعداد خطاهای پس از انتشار
- زمان رفع خطا
- میزان موفقیت تست‌ها
- رضایت کاربر
- قابلیت نگهداری
- امنیت و پایداری

## جمع‌بندی

AI می‌تواند سرعت تولید کد را افزایش دهد، اما توسعه سریع فقط با نوشتن کد بیشتر اتفاق نمی‌افتد. هدف اصلی باید تولید ارزش قابل اعتماد باشد.
`,
  },
  {
    slug: "delegate-project-to-ai-agent-safely",
    title: "چگونه یک پروژه را به AI Agent بسپاریم بدون اینکه کنترل کد را از دست بدهیم؟",
    titleEn: "How to Hand a Project to an AI Agent Without Losing Control of the Code",
    excerpt:
      "سپردن پروژه به Agent بدون از دست دادن کنترل کد ممکن است؛ با شناخت وضعیت پروژه، تقسیم وظیفه به مراحل کوچک، محدودیت‌های صریح و بررسی دقیق تغییرات.",
    excerptEn:
      "Delegating to an agent without losing control is possible — know the state of your project, split the work into small steps, set explicit constraints and review every change carefully.",
    category: "Workflow",
    level: "متوسط تا پیشرفته",
    date: "۳۰ بهمن ۱۴۰۴",
    dateISO: "2026-02-19",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Workflow", "AI Agents", "Git", "Best Practices"],
    content: `
استفاده از Agent برای تغییر پروژه می‌تواند بسیار سریع باشد، اما یک اشتباه کوچک در تعریف وظیفه ممکن است باعث تغییر فایل‌های نامرتبط یا خراب شدن قابلیت‌های قبلی شود.

## ۱. قبل از شروع، وضعیت پروژه را بشناسید

پیش از هر تغییر مهم:

- ساختار پوشه‌ها را بررسی کنید.
- وضعیت Git را ببینید.
- فایل‌های مرتبط را مشخص کنید.
- هدف دقیق را بنویسید.
- محدودیت‌های پروژه را تعیین کنید.

## ۲. وظیفه را به مراحل کوچک تقسیم کنید

- تحلیل قابلیت فعلی
- طراحی راه‌حل
- تغییر Backend
- تغییر رابط کاربری
- تست
- بررسی نهایی

## ۳. محدودیت‌های صریح بنویسید

\`\`\`text
Preserve all unrelated functionality.
Do not change the visual design.
Do not remove existing routes.
Do not modify the database schema unless required.
Do not rewrite entire files for a small fix.
\`\`\`

## ۴. تغییرات را بررسی کنید

بعد از اجرای Agent فقط به جمله «Done» اعتماد نکنید.

بررسی کنید:

- چه فایل‌هایی تغییر کرده‌اند؟
- آیا فایل جدیدی ایجاد شده؟
- آیا وابستگی جدیدی اضافه شده؟
- آیا تست اجرا شده؟
- آیا رفتار مورد انتظار درست است؟

## ۵. اهمیت Git

Git امکان بررسی تفاوت‌ها و بازگشت به وضعیت قبلی را فراهم می‌کند.

## جمع‌بندی

یک Agent زمانی بیشترین ارزش را دارد که در یک فرایند کنترل‌شده فعالیت کند. وظیفه کوچک، محدودیت روشن، بررسی تغییرات و تست، چهار اصل مهم همکاری حرفه‌ای با Agent هستند.
`,
  },
  {
    slug: "clean-frontend-architecture",
    title: "معماری تمیز در پروژه‌های فرانت‌اند؛ از فایل‌های شلوغ تا ساختار قابل نگهداری",
    titleEn: "Clean Frontend Architecture: From Crowded Files to a Maintainable Structure",
    excerpt:
      "از فایل‌های شلوغ تا ساختاری قابل نگهداری؛ تفکیک مسئولیت‌ها، مفهوم Component، جداسازی منطق و پرهیز از پیچیدگی غیرضروری در پروژه‌های فرانت‌اند.",
    excerptEn:
      "From crowded files to a maintainable structure — separating responsibilities, the component mindset, isolating logic and avoiding needless complexity in frontend projects.",
    category: "Frontend",
    level: "متوسط",
    date: "۱۶ بهمن ۱۴۰۴",
    dateISO: "2026-02-05",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Frontend", "Architecture", "Component", "JavaScript"],
    content: `
در ابتدای ساخت یک سایت، قرار دادن همه کدها در یک فایل ممکن است سریع و ساده باشد. اما وقتی پروژه بزرگ‌تر می‌شود، پیدا کردن یک تابع، اصلاح یک بخش یا جلوگیری از خراب شدن قابلیت‌های دیگر دشوارتر خواهد شد.

معماری فرانت‌اند یعنی کد را به شکلی سازمان‌دهی کنیم که توسعه، تست و نگهداری آن آسان‌تر باشد.

## ۱. تفکیک مسئولیت‌ها

یک ساختار نمونه:

\`\`\`text
frontend/
├── components/
├── pages/
├── services/
├── utils/
├── styles/
└── main.js
\`\`\`

## ۲. Component چیست؟

کامپوننت بخشی مستقل از رابط کاربری است که می‌تواند دوباره استفاده شود؛ مانند:

- دکمه
- کارت مقاله
- نوار ناوبری
- فرم ورود
- پنجره اعلان

## ۳. چرا جداسازی منطق مهم است؟

\`\`\`text
UI
 ↓
Event Handler
 ↓
Validation
 ↓
API Service
 ↓
Response Handling
\`\`\`

## ۴. Vanilla JavaScript هم به معماری نیاز دارد

برای داشتن ساختار خوب، حتماً به React یا Framework خاصی نیاز نیست.

## ۵. از پیچیدگی غیرضروری دوری کنید

معماری تمیز به معنی ساختن ده‌ها پوشه برای یک پروژه کوچک نیست.

## جمع‌بندی

پروژه فرانت‌اند خوب فقط ظاهر زیبا ندارد. ساختار داخلی آن نیز باید قابل فهم، قابل توسعه و قابل نگهداری باشد.
`,
  },
  {
    slug: "how-javascript-runs-in-browser",
    title: "JavaScript در مرورگر دقیقاً چگونه اجرا می‌شود؟",
    titleEn: "How Exactly Does JavaScript Run in the Browser?",
    excerpt:
      "Call Stack، Promise و Event Loop چگونه کار می‌کنند؟ درک نحوه‌ی اجرای JavaScript در مرورگر برای طراحی برنامه‌های تعاملی و غیرهم‌زمان بهتر.",
    excerptEn:
      "How do the call stack, promises and the event loop work? Understanding JavaScript execution in the browser is the key to better interactive and asynchronous programs.",
    category: "JavaScript",
    level: "متوسط تا پیشرفته",
    date: "۲ بهمن ۱۴۰۴",
    dateISO: "2026-01-22",
    readingTime: "۹ دقیقه مطالعه",
    tags: ["JavaScript", "Event Loop", "Async", "Browser"],
    content: `
درک نحوه اجرای JavaScript، Call Stack، Promise و Event Loop باعث می‌شود برنامه‌های تعاملی و Asynchronous را بهتر طراحی کنیم.

## ۱. JavaScript و اجرای کد

مرورگر برای اجرای JavaScript از موتورهای مخصوص استفاده می‌کند و محیط مرورگر امکاناتی مانند DOM، Timerها و درخواست‌های شبکه را در اختیار برنامه قرار می‌دهد.

## ۲. Call Stack چیست؟

Call Stack ساختاری است که اجرای توابع فعال را مدیریت می‌کند.

\`\`\`javascript
function greet() {
  console.log("Hello");
}

greet();
\`\`\`

## ۳. Promise و کارهای غیرهم‌زمان

مثلاً:

\`\`\`javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

console.log("End");
\`\`\`

خروجی معمولاً:

\`\`\`text
Start
End
Timer
\`\`\`

صفر بودن زمان Timer به معنی اجرای فوری آن نیست.

## ۴. Event Loop

Event Loop هماهنگی میان اجرای کد، Stack و صف‌های وظایف را بر عهده دارد.

## ۵. چرا این موضوع در سایت مهم است؟

اجرای طولانی JavaScript می‌تواند باعث تأخیر در کلیک‌ها، اسکرول و انیمیشن‌ها شود.

## جمع‌بندی

آشنایی با Call Stack، Event Loop و عملیات غیرهم‌زمان به برنامه‌نویس کمک می‌کند رفتار برنامه را بهتر پیش‌بینی کند.
`,
  },
  {
    slug: "why-is-website-slow",
    title: "چرا سایت کند است؟ راهنمای عمیق بهینه‌سازی عملکرد وب",
    titleEn: "Why Is the Website Slow? A Deep Guide to Web Performance",
    excerpt:
      "تصاویر سنگین، JavaScript اضافه، فونت‌های متعدد و مشکلات سرور؛ راهنمای یافتن علت کندی سایت و بهینه‌سازی بر اساس Core Web Vitals.",
    excerptEn:
      "Heavy images, extra JavaScript, too many fonts and server problems — how to find the real cause of a slow site and optimize against Core Web Vitals.",
    category: "Performance",
    level: "متوسط",
    date: "۱۸ دی ۱۴۰۴",
    dateISO: "2026-01-08",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Performance", "Core Web Vitals", "بهینه‌سازی", "Frontend"],
    content: `
کاربر انتظار دارد یک سایت سریع باز شود، دکمه‌ها بدون تأخیر کار کنند و محتوای اصلی به‌موقع نمایش داده شود.

## ۱. منابع سنگین

تصاویر بزرگ، فونت‌های متعدد و فایل‌های JavaScript غیرضروری می‌توانند زمان بارگذاری را افزایش دهند.

## ۲. JavaScript بیش از حد

راهکارها:

- حذف کدهای غیرضروری
- تقسیم کدها
- کاهش محاسبات تکراری
- استفاده مناسب از Event Delegation
- بهینه‌سازی DOM

## ۳. فونت‌ها

فونت‌های سفارشی ظاهر سایت را بهتر می‌کنند، اما تعداد زیاد فایل‌ها و وزن‌های غیرضروری می‌تواند بر بارگذاری اثر بگذارد.

## ۴. Core Web Vitals

سه معیار مهم:

- LCP
- INP
- CLS

## ۵. چگونه مشکل را پیدا کنیم؟

ابتدا عملکرد را اندازه‌گیری کنید و سپس مشخص کنید مشکل از شبکه، منابع، JavaScript، سرور یا Database است.

## جمع‌بندی

سرعت سایت حاصل همکاری فرانت‌اند، Backend، شبکه، تصاویر، فونت‌ها و معماری است.
`,
  },
  {
    slug: "web-accessibility-for-everyone",
    title: "دسترسی‌پذیری وب؛ چگونه سایتی بسازیم که همه بتوانند از آن استفاده کنند؟",
    titleEn: "Web Accessibility: How to Build a Site Everyone Can Use",
    excerpt:
      "سایت خوب برای همه قابل استفاده است؛ از HTML معنایی و دسترسی با صفحه‌کلید تا فرم‌های قابل فهم، کنتراست رنگ و تست دسترسی‌پذیری.",
    excerptEn:
      "A good site works for everyone — semantic HTML and keyboard access, understandable forms, color contrast and accessibility testing.",
    category: "Accessibility",
    level: "متوسط",
    date: "۴ دی ۱۴۰۴",
    dateISO: "2025-12-25",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Accessibility", "HTML", "UX", "استانداردهای وب"],
    content: `
یک سایت خوب نباید فقط برای کاربری طراحی شود که با ماوس، صفحه‌نمایش بزرگ و شرایط ایده‌آل از آن استفاده می‌کند.

## ۱. HTML معنایی

استفاده از عناصر مناسب HTML به مرورگر و فناوری‌های کمکی کمک می‌کند ساختار صفحه را بهتر درک کنند.

## ۲. دسترسی با صفحه‌کلید

تمام کنترل‌های مهم باید با صفحه‌کلید قابل دسترسی باشند.

## ۳. فرم‌های قابل فهم

هر ورودی باید برچسب مشخص داشته باشد و خطاهای فرم واضح نمایش داده شوند.

## ۴. رنگ و کنتراست

رنگ نباید تنها راه انتقال اطلاعات باشد.

## ۵. تست دسترسی‌پذیری

سایت را با صفحه‌کلید، اندازه‌های مختلف صفحه و ابزارهای بررسی دسترسی‌پذیری آزمایش کنید.

## جمع‌بندی

دسترسی‌پذیری بخشی از کیفیت واقعی سایت است.
`,
  },
  {
    slug: "frontend-security-secrets",
    title: "امنیت فرانت‌اند؛ چه اطلاعاتی را نباید هرگز به مرورگر بسپاریم؟",
    titleEn: "Frontend Security: What Should Never Be Trusted to the Browser",
    excerpt:
      "مرورگر مرز اعتماد نیست؛ چرا Secretها، تصمیم‌های امنیتی و اعتبارسنجی هرگز نباید فقط به فرانت‌اند سپرده شوند و XSS چگونه شکل می‌گیرد.",
    excerptEn:
      "The browser is not a trust boundary — why secrets, security decisions and validation must never live only in the frontend, and how XSS takes shape.",
    category: "امنیت وب",
    level: "متوسط تا پیشرفته",
    date: "۲۰ آذر ۱۴۰۴",
    dateISO: "2025-12-11",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["امنیت وب", "XSS", "Security", "Frontend"],
    content: `
مرورگر محیطی است که کد فرانت‌اند در آن اجرا می‌شود. بنابراین نباید اطلاعات محرمانه یا تصمیم‌های امنیتی مهم را صرفاً به رابط کاربری بسپاریم.

## ۱. Secret چیست؟

Secret اطلاعاتی مانند کلید خصوصی، رمز عبور سرویس، Token حساس یا اطلاعات دسترسی است.

\`\`\`text
Frontend code ≠ Secure secret storage
\`\`\`

## ۲. مخفی کردن دکمه امنیت نیست

مخفی کردن دکمه پنل مدیریت فقط تجربه کاربری را کنترل می‌کند و جلوی درخواست مستقیم به API را نمی‌گیرد.

Backend باید هویت و مجوز را بررسی کند.

## ۳. XSS چیست؟

Cross-Site Scripting یا XSS زمانی رخ می‌دهد که داده کنترل‌نشده به شکلی ناامن در صفحه اجرا شود.

## ۴. اعتبارسنجی سمت کاربر کافی نیست

Backend باید داده‌ها را دوباره بررسی کند.

## ۵. توکن‌ها و نشست‌ها

روش ذخیره و مدیریت توکن باید بر اساس معماری و مدل تهدید پروژه انتخاب شود.

## جمع‌بندی

فرانت‌اند بخشی مهم از امنیت است، اما مرز اعتماد نیست.
`,
  },
  {
    slug: "rest-api-design",
    title: "REST API چیست و چگونه یک API حرفه‌ای طراحی کنیم؟",
    titleEn: "What Is a REST API and How Do You Design One Professionally?",
    excerpt:
      "از متدهای HTTP و Status Codeها تا ساختار پاسخ منظم و صفحه‌بندی؛ اصول طراحی یک REST API حرفه‌ای با قرارداد مشخص.",
    excerptEn:
      "From HTTP methods and status codes to clean response structure and pagination — the principles of designing a professional REST API with a clear contract.",
    category: "Backend",
    level: "متوسط",
    date: "۶ آذر ۱۴۰۴",
    dateISO: "2025-11-27",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Backend", "REST", "API", "HTTP"],
    content: `
API پل ارتباطی میان بخش‌های مختلف نرم‌افزار است و REST یکی از سبک‌های رایج برای طراحی APIهای وب است.

## ۱. API چیست؟

API قراردادی برای ارتباط میان نرم‌افزارهاست.

مثلاً:

\`GET /api/articles\`

## ۲. متدهای HTTP

| Method | کاربرد        |
| ------ | ------------- |
| GET    | دریافت داده   |
| POST   | ایجاد داده    |
| PUT    | جایگزینی کامل |
| PATCH  | تغییر بخشی    |
| DELETE | حذف           |

## ۳. Status Codeها

نمونه‌ها:

\`200 OK\`

\`201 Created\`

\`400 Bad Request\`

\`401 Unauthorized\`

\`403 Forbidden\`

\`404 Not Found\`

\`500 Internal Server Error\`

## ۴. طراحی پاسخ منظم

\`\`\`json
{
  "data": {
    "id": 12,
    "title": "Learning APIs"
  },
  "error": null
}
\`\`\`

## ۵. Pagination

برای مجموعه‌های بزرگ بهتر است داده‌ها صفحه‌بندی شوند.

\`\`\`text
GET /api/articles?page=2&limit=20
\`\`\`

## جمع‌بندی

API خوب باید قرارداد مشخص، Status Code مناسب، ساختار پاسخ منظم، اعتبارسنجی و کنترل دسترسی داشته باشد.
`,
  },
  {
    slug: "sql-vs-nosql",
    title: "SQL یا NoSQL؛ کدام پایگاه داده برای پروژه ما مناسب‌تر است؟",
    titleEn: "SQL or NoSQL: Which Database Fits Your Project?",
    excerpt:
      "پایگاه داده رابطه‌ای یا NoSQL؟ معیارهای انتخاب مانند روابط داده‌ها، تراکنش‌ها، شکل داده‌ها و مقیاس‌پذیری را مرور می‌کنیم تا انتخاب آگاهانه‌تری داشته باشید.",
    excerptEn:
      "Relational or NoSQL? We review the selection criteria — data relationships, transactions, data shape and scalability — so you can make a more informed choice.",
    category: "Database",
    level: "متوسط",
    date: "۲۲ آبان ۱۴۰۴",
    dateISO: "2025-11-13",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Database", "SQL", "NoSQL", "Backend"],
    content: `
پایگاه داده یکی از مهم‌ترین بخش‌های هر نرم‌افزار واقعی است.

## ۱. پایگاه داده رابطه‌ای

داده‌ها معمولاً در جدول‌هایی با ستون و ردیف ذخیره می‌شوند.

مثلاً:

\`\`\`text
Students
Teachers
Classes
Lessons
Grades
\`\`\`

## ۲. SQL چیست؟

SQL زبان رایج برای کار با بسیاری از پایگاه‌های داده رابطه‌ای است.

\`\`\`sql
SELECT name
FROM students
WHERE class_id = 8;
\`\`\`

## ۳. NoSQL چیست؟

NoSQL به خانواده‌ای از پایگاه‌های داده اشاره دارد که الزاماً از مدل جدولی رابطه‌ای استفاده نمی‌کنند.

## ۴. معیار انتخاب

- روابط میان داده‌ها
- نیاز به تراکنش
- شکل داده‌ها
- حجم و الگوی دسترسی
- امکانات تیم
- هزینه نگهداری
- نیازهای مقیاس‌پذیری

## ۵. آیا SQL قدیمی شده است؟

خیر. پایگاه‌های داده رابطه‌ای همچنان برای بسیاری از سیستم‌های مالی، آموزشی، مدیریتی و تجاری انتخاب مناسبی هستند.

## جمع‌بندی

هیچ پایگاه داده‌ای برای همه پروژه‌ها بهترین نیست.
`,
  },
  {
    slug: "database-index-explained",
    title: "Database Index چیست و چرا می‌تواند جست‌وجو را سریع‌تر کند؟",
    titleEn: "What Is a Database Index and Why Can It Make Searches Faster?",
    excerpt:
      "Index مانند فهرست کتاب جست‌وجو را سریع می‌کند، اما همیشه هم خوب نیست؛ با ساختار Index، هزینه‌های آن و خواندن Query Plan آشنا می‌شویم.",
    excerptEn:
      "An index speeds up lookups like a book's table of contents — but it isn't always good. We look at how indexes work, what they cost, and how to read a query plan.",
    category: "Database Performance",
    level: "متوسط تا پیشرفته",
    date: "۸ آبان ۱۴۰۴",
    dateISO: "2025-10-30",
    readingTime: "۷ دقیقه مطالعه",
    tags: ["Database", "Index", "Performance", "SQL"],
    content: `
فرض کنید یک جدول شامل میلیون‌ها رکورد داریم و می‌خواهیم کاربری را بر اساس ایمیل پیدا کنیم. Index یکی از ابزارهای مهم برای بهبود عملکرد جست‌وجو است.

## ۱. Index چگونه کار می‌کند؟

Index ساختاری کمکی است که پایگاه داده می‌تواند برای پیدا کردن رکوردها از آن استفاده کند.

ایده اصلی شبیه فهرست یک کتاب است.

## ۲. مثال

\`\`\`sql
SELECT *
FROM users
WHERE email = 'user@example.com';
\`\`\`

Index مناسب روی \`email\` می‌تواند برای چنین جست‌وجویی مفید باشد.

## ۳. Index همیشه خوب نیست

Indexها:

- فضای ذخیره‌سازی مصرف می‌کنند.
- ممکن است درج داده را کندتر کنند.
- هنگام تغییر رکوردها باید به‌روزرسانی شوند.
- می‌توانند پیچیدگی اضافه کنند.

## ۴. Query Plan

با بررسی Query Plan می‌توان فهمید پایگاه داده چگونه Query را اجرا می‌کند.

## ۵. اشتباه رایج

ایجاد Index روی تمام ستون‌ها روش مناسبی نیست.

## جمع‌بندی

Index باید هدفمند و بر اساس Queryهای واقعی استفاده شود.
`,
  },
  {
    slug: "modern-web-authentication",
    title: "احراز هویت مدرن در وب؛ Session، JWT و Refresh Token",
    titleEn: "Modern Web Authentication: Sessions, JWT and Refresh Tokens",
    excerpt:
      "Authentication و Authorization چه تفاوتی دارند؟ مروری بر مدل Session، ساختار JWT، نقش Refresh Token و نکات امنیتی احراز هویت مدرن.",
    excerptEn:
      "What is the difference between authentication and authorization? A review of the session model, JWT structure, the role of refresh tokens and modern auth security notes.",
    category: "Authentication",
    level: "متوسط تا پیشرفته",
    date: "۲۴ مهر ۱۴۰۴",
    dateISO: "2025-10-16",
    readingTime: "۹ دقیقه مطالعه",
    tags: ["Authentication", "JWT", "Session", "Security"],
    content: `
بسیاری از سایت‌ها باید بدانند کاربر چه کسی است و چه اجازه‌هایی دارد.

## ۱. Authentication و Authorization

Authentication یعنی تشخیص هویت کاربر.

Authorization یعنی بررسی اینکه کاربر چه اجازه‌ای دارد.

## ۲. Session چیست؟

در مدل Session، سرور اطلاعات نشست کاربر را مدیریت می‌کند و مرورگر معمولاً یک شناسه نشست دریافت می‌کند.

## ۳. JWT چیست؟

JWT قالبی برای انتقال اطلاعات قابل اعتبارسنجی است. محتوای معمول JWT رمزنگاری‌شده و محرمانه نیست و امضای آن برای تشخیص تغییر غیرمجاز استفاده می‌شود.

پس نباید اطلاعات حساس را داخل JWT قرار داد.

## ۴. Refresh Token

در برخی معماری‌ها، Access Token کوتاه‌عمر است و Refresh Token برای دریافت Access Token جدید استفاده می‌شود.

## ۵. نکات امنیتی

- رمز عبور را با Hash امن ذخیره کنید.
- برای نشست‌ها انقضا در نظر بگیرید.
- مجوزها را در Backend بررسی کنید.
- Tokenها را از دسترسی JavaScript غیرقابل اعتماد محافظت کنید.
- در برابر CSRF و سرقت نشست تدابیر مناسب اتخاذ کنید.

## جمع‌بندی

Session و JWT ابزارهایی برای طراحی احراز هویت هستند، نه راه‌حل جادویی امنیت.
`,
  },
  {
    slug: "secure-file-upload",
    title: "چگونه یک سیستم آپلود فایل امن بسازیم؟",
    titleEn: "How Do You Build a Secure File Upload System?",
    excerpt:
      "آپلود فایل یکی از حساس‌ترین قابلیت‌های وب است؛ از محدودیت اندازه و بررسی نوع واقعی فایل تا نام‌گذاری امن، کنترل دسترسی و ثبت رخدادها.",
    excerptEn:
      "File upload is one of the most sensitive features on the web — from size limits and real file-type checks to safe naming, access control and event logging.",
    category: "Flask و امنیت",
    level: "متوسط تا پیشرفته",
    date: "۱۰ مهر ۱۴۰۴",
    dateISO: "2025-10-02",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Flask", "امنیت وب", "Backend", "File Upload"],
    content: `
آپلود فایل در سایت‌هایی مانند سامانه‌های آموزشی، وبلاگ‌ها و پنل‌های مدیریتی قابلیت مهمی است.

## ۱. چرا آپلود فایل خطرناک است؟

فایل ممکن است:

- حجم بسیار زیادی داشته باشد.
- نوع واقعی آن با پسوند متفاوت باشد.
- نام خطرناک داشته باشد.
- حاوی محتوای مخرب باشد.
- باعث مصرف بیش از حد منابع شود.

## ۲. محدودیت اندازه

سرور باید حداکثر اندازه فایل را تعیین کند.

## ۳. نام فایل

نباید نام فایل کاربر مستقیماً به‌عنوان مسیر ذخیره‌سازی استفاده شود.

## ۴. نوع فایل

پسوند به‌تنهایی معیار مطمئنی برای نوع فایل نیست.

## ۵. کنترل دسترسی

فایل خصوصی نباید فقط با دانستن URL قابل دسترسی باشد.

## ۶. ثبت خطا و نظارت

آپلودهای ناموفق و فایل‌های ردشده باید به شکل مناسب ثبت شوند.

## جمع‌بندی

سیستم آپلود فایل امن ترکیبی از اعتبارسنجی، محدودیت منابع، ذخیره‌سازی مناسب و کنترل دسترسی است.
`,
  },
  {
    slug: "testing-unit-integration-e2e",
    title: "تست‌نویسی از صفر؛ Unit، Integration و End-to-End چه تفاوتی دارند؟",
    titleEn: "Testing from Scratch: How Unit, Integration and End-to-End Tests Differ",
    excerpt:
      "Unit، Integration و End-to-End چه تفاوتی دارند و هر کدام چه چیزی را بررسی می‌کنند؟ ویژگی‌های تست خوب و اهمیت بیشتر تست در دوران تولید کد با AI.",
    excerptEn:
      "What separates unit, integration and end-to-end tests, and what does each one actually verify? The traits of good tests — and why they matter even more in the AI era.",
    category: "Testing",
    level: "متوسط",
    date: "۲۷ شهریور ۱۴۰۴",
    dateISO: "2025-09-18",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Testing", "Unit Test", "Integration", "E2E"],
    content: `
تست‌نویسی یکی از راه‌های مهم اطمینان از رفتار نرم‌افزار است.

## ۱. Unit Test

Unit Test یک واحد کوچک از منطق برنامه را بررسی می‌کند.

\`\`\`python
def add(a, b):
    return a + b
\`\`\`

## ۲. Integration Test

در تست یکپارچه، چند بخش با هم بررسی می‌شوند:

\`\`\`text
Request
  ↓
Route
  ↓
Database
  ↓
Response
\`\`\`

## ۳. End-to-End Test

یک مسیر کامل کاربر را بررسی می‌کند:

\`\`\`text
Open website
   ↓
Login
   ↓
Open dashboard
   ↓
Create article
   ↓
Verify article
\`\`\`

## ۴. تست خوب چه ویژگی دارد؟

- قابل تکرار
- نتیجه مشخص
- مستقل از شرایط تصادفی
- بررسی رفتار مهم
- خطای قابل تشخیص

## ۵. تست و AI

وقتی AI کد تولید می‌کند، تست اهمیت بیشتری پیدا می‌کند.

## جمع‌بندی

Unit، Integration و End-to-End جایگزین یکدیگر نیستند و می‌توانند در کنار هم پوشش مناسبی ایجاد کنند.
`,
  },
  {
    slug: "what-is-docker",
    title: "Docker چیست و چرا توسعه‌دهنده باید کانتینرها را بشناسد؟",
    titleEn: "What Is Docker and Why Should Developers Know Containers?",
    excerpt:
      "Image و Container چه تفاوتی دارند؟ چرا Docker محیط‌های توسعه را یکدست می‌کند و Dockerfile چگونه این فرایند را توصیف می‌کند.",
    excerptEn:
      "How do images differ from containers? Why Docker makes development environments consistent, and how a Dockerfile describes the whole process.",
    category: "DevOps",
    level: "متوسط",
    date: "۱۳ شهریور ۱۴۰۴",
    dateISO: "2025-09-04",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["DevOps", "Docker", "Container", "Deployment"],
    content: `
Docker راهی برای بسته‌بندی برنامه و وابستگی‌های آن در محیط‌های قابل تکرار فراهم می‌کند.

## ۱. Image و Container

Image یک الگوی بسته‌بندی‌شده برای اجرای برنامه است.

Container نمونه‌ای در حال اجرا از یک Image است.

## ۲. چرا مفید است؟

Docker می‌تواند اختلاف محیط‌های توسعه را کاهش دهد.

## ۳. Dockerfile

نمونه:

\`\`\`dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["python", "app.py"]
\`\`\`

## ۴. Container جایگزین کامل ماشین مجازی نیست

کانتینرها معمولاً سبک‌تر از ماشین مجازی هستند، اما مدل ایزوله‌سازی آن‌ها یکسان نیست.

## ۵. کاربرد در پروژه واقعی

Docker می‌تواند برای Backend، Database، سرویس‌های کمکی، تست و CI/CD استفاده شود.

## جمع‌بندی

Docker ابزاری برای ساخت محیط‌های قابل تکرار و بسته‌بندی نرم‌افزار است.
`,
  },
  {
    slug: "what-is-ci-cd",
    title: "CI/CD چیست و چگونه انتشار نرم‌افزار را خودکار کنیم؟",
    titleEn: "What Is CI/CD and How Do You Automate Software Releases?",
    excerpt:
      "از Continuous Integration تا Continuous Deployment؛ ساختار یک Pipeline نمونه، فایده‌های CI/CD و نکات مهم مدیریت Secretها و مجوزها.",
    excerptEn:
      "From continuous integration to continuous deployment — the anatomy of a sample pipeline, the benefits of CI/CD, and the key rules for handling secrets and permissions.",
    category: "DevOps",
    level: "متوسط",
    date: "۳۰ مرداد ۱۴۰۴",
    dateISO: "2025-08-21",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["DevOps", "CI/CD", "Automation", "Deployment"],
    content: `
CI/CD برای خودکارسازی بخش‌هایی از فرایند ساخت، تست و تحویل نرم‌افزار استفاده می‌شود.

## ۱. Continuous Integration

Pipeline می‌تواند:

- کد را دریافت کند.
- وابستگی‌ها را نصب کند.
- تست‌ها را اجرا کند.
- خطاهای ساخت را گزارش دهد.

## ۲. Continuous Delivery و Deployment

Continuous Delivery نرم‌افزار را برای انتشار آماده می‌کند.

Continuous Deployment می‌تواند انتشار نسخه‌های تأییدشده را خودکار کند.

## ۳. Pipeline نمونه

\`\`\`text
Push to Git
    ↓
Install dependencies
    ↓
Run tests
    ↓
Build
    ↓
Security checks
    ↓
Deploy
\`\`\`

## ۴. چرا مهم است؟

CI/CD می‌تواند خطاها را زودتر آشکار کند و فرایند انتشار را قابل پیش‌بینی‌تر کند.

## ۵. نکات مهم

Secretها باید به‌درستی مدیریت شوند و مجوزهای Pipeline بیش از نیاز گسترده نباشند.

## جمع‌بندی

CI/CD فقط اجرای خودکار چند فرمان نیست؛ یک فرایند مهندسی برای افزایش قابلیت اطمینان در تحویل نرم‌افزار است.
`,
  },
  {
    slug: "professional-open-source-on-github",
    title: "چگونه یک پروژه متن‌باز حرفه‌ای در GitHub بسازیم؟",
    titleEn: "How to Build a Professional Open-Source Project on GitHub",
    excerpt:
      "قرار دادن کد در GitHub به‌تنهایی کافی نیست؛ README خوب، ساختار مرتب Repository، Issue و Pull Request، مجوز و امنیت Repository را مرور می‌کنیم.",
    excerptEn:
      "Putting code on GitHub alone is not enough — we review a good README, a tidy repository structure, issues and pull requests, licensing and repository security.",
    category: "Git و GitHub",
    level: "متوسط",
    date: "۱۶ مرداد ۱۴۰۴",
    dateISO: "2025-08-07",
    readingTime: "۸ دقیقه مطالعه",
    tags: ["Git", "GitHub", "متن‌باز", "Docs"],
    content: `
قرار دادن کد در GitHub به‌تنهایی یک پروژه متن‌باز حرفه‌ای ایجاد نمی‌کند.

## ۱. README خوب

README باید پاسخ دهد:

- پروژه چیست؟
- چه مشکلی را حل می‌کند؟
- چگونه نصب می‌شود؟
- چگونه اجرا می‌شود؟
- چه امکاناتی دارد؟
- چگونه می‌توان مشارکت کرد؟

## ۲. ساختار Repository

\`\`\`text
project/
├── README.md
├── LICENSE
├── .gitignore
├── docs/
├── src/
├── tests/
└── requirements.txt
\`\`\`

## ۳. Issue و Pull Request

Issue برای ثبت مشکل، پیشنهاد یا وظیفه استفاده می‌شود.

Pull Request برای پیشنهاد تغییرات و بررسی آن‌ها پیش از ادغام در Branch اصلی است.

## ۴. مجوز نرم‌افزار

مجوز مشخص می‌کند دیگران چه حقوقی برای استفاده، تغییر یا توزیع نرم‌افزار دارند.

## ۵. امنیت Repository

اطلاعات محرمانه مانند API Key و Password نباید در Repository قرار بگیرند.

## ۶. پروژه شخصی و رزومه

یک Repository مرتب می‌تواند مهارت‌های برنامه‌نویس را بهتر نشان دهد.

## جمع‌بندی

پروژه متن‌باز حرفه‌ای ترکیبی از کد خوب، مستندات مناسب، تاریخچه قابل فهم و فرایند همکاری مشخص است.
`,
  },
  {
    slug: "from-personal-project-to-production",
    title: "از پروژه شخصی تا محصول واقعی؛ چه چیزهایی قبل از انتشار مهم‌اند؟",
    titleEn: "From Personal Project to Real Product: What Matters Before Release",
    excerpt:
      "انتشار محصول، شروع مرحله‌ی جدید توسعه است؛ چک‌لیست امنیت، پشتیبان‌گیری، عملکرد، تجربه کاربر و مستندات پیش از عرضه‌ی واقعی پروژه.",
    excerptEn:
      "Shipping starts a new phase of development — a pre-launch checklist covering security, backups, performance, user experience and documentation.",
    category: "Full Stack",
    level: "متوسط تا پیشرفته",
    date: "۲ مرداد ۱۴۰۴",
    dateISO: "2025-07-24",
    readingTime: "۹ دقیقه مطالعه",
    tags: ["Full Stack", "Release", "امنیت", "چک‌لیست"],
    content: `
ساخت یک پروژه در کامپیوتر شخصی با ارائه آن به کاربران واقعی تفاوت زیادی دارد.

## ۱. امنیت

قبل از انتشار باید موارد زیر بررسی شوند:

- احراز هویت
- مجوزها
- مدیریت Secretها
- اعتبارسنجی ورودی‌ها
- تنظیمات امنیتی سرور
- کنترل دسترسی فایل‌ها
- مدیریت خطاها
- وابستگی‌های آسیب‌پذیر

## ۲. پشتیبان‌گیری

فقط داشتن Backup کافی نیست؛ امکان بازیابی آن نیز باید آزمایش شود.

## ۳. مدیریت خطا و Logging

کاربر نباید با Stack Trace یا جزئیات حساس داخلی روبه‌رو شود.

## ۴. عملکرد و مقیاس‌پذیری

موارد مهم:

- زمان پاسخ API
- مصرف حافظه
- ظرفیت Database
- محدودیت درخواست‌ها
- اندازه فایل‌ها
- Cache
- منابع استاتیک

## ۵. تجربه کاربر

مسیرهای اصلی کاربر باید بررسی شوند:

- ورود و خروج
- نمایش خطا
- بازیابی اطلاعات
- موبایل
- دسترسی‌پذیری
- Loading
- Empty states
- پشتیبانی

## ۶. مستندات

مستندات باید نصب، اجرا، پیکربندی و نگهداری محصول را توضیح دهند.

## ۷. چک‌لیست پیش از انتشار

\`\`\`text
☐ احراز هویت و مجوزها بررسی شده‌اند
☐ تست‌های اصلی اجرا شده‌اند
☐ پشتیبان‌گیری و بازیابی آزمایش شده است
☐ اطلاعات محرمانه در کد قرار ندارند
☐ خطاها و Logها بررسی شده‌اند
☐ عملکرد و مصرف منابع ارزیابی شده است
☐ رابط کاربری در اندازه‌های مختلف بررسی شده است
☐ راهنمای نصب و استفاده آماده است
\`\`\`

## جمع‌بندی

انتشار محصول پایان برنامه‌نویسی نیست؛ شروع مرحله‌ای جدید از توسعه است. نرم‌افزار واقعی باید قابل اعتماد، قابل نگهداری، امن و آماده پاسخ‌گویی به نیازهای کاربران باشد.
`,
  },
];

export const blogPosts: BlogPost[] = [...aiBlogPosts, ...aiBlogPostsLatest, ...originalBlogPosts].sort(
  (a, b) => Date.parse(b.dateISO) - Date.parse(a.dateISO)
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* رزومه                                                              */
/* ------------------------------------------------------------------ */

export const resumeSummary =
  "دانش‌آموز ۱۴ ساله‌ی پایه نهم از خمینی‌شهر اصفهان و توسعه‌دهنده‌ی فول‌استک خودآموخته. برنامه‌نویسی را از ۱۳ سالگی با پایتون شروع کردم و امروز با React و Next.js محصول‌هایی می‌سازم که در مدرسه و زندگی واقعی استفاده می‌شوند. علاقه‌مند به متن‌باز، معماری تمیز و یاد دادن به هم‌سن‌وسال‌ها.";

export const resumeSummaryEn =
  "A 14-year-old 9th-grade student from Khomeinishahr, Isfahan, and a self-taught full-stack developer. I started programming with Python at 13 and today I build products with React and Next.js that are actually used at school and in real life. Interested in open source, clean architecture and teaching people my own age.";

export const resumeLanguages = [
  { name: "فارسی", nameEn: "Persian", level: "زبان مادری (۱۰۰٪)", levelEn: "Native (100%)" },
  { name: "انگلیسی", nameEn: "English", level: "خوب (۷۵٪)", levelEn: "Good (75%)" },
  { name: "عربی", nameEn: "Arabic", level: "مقدماتی (۲۵٪)", levelEn: "Beginner (25%)" },
];
