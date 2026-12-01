import type { Article } from '../types/home.types';
import workspaceMd from '../../../assets/images/studio_workspace_dark_1795910108611-md.webp';
import workspaceSm from '../../../assets/images/studio_workspace_dark_1795910108611-sm.webp';

export const ARTICLES_DATA: readonly Article[] = [
  {
    id: 'scalable-react-architecture',
    slug: 'building-scalable-react-apps',
    title: {
      en: 'Building Scalable React Apps',
      fa: 'ساخت اپلیکیشن‌های مقیاس‌پذیر React',
    },
    category: {
      en: 'Engineering',
      fa: 'مهندسی',
    },
    publishedAt: {
      en: 'Nov 18, 2026',
      fa: '۲۷ آبان ۱۴۰۵',
    },
    dateTime: '2026-11-18',
    readTime: {
      en: '6 min read',
      fa: '۶ دقیقه مطالعه',
    },
    authorName: {
      en: 'Sara Ahmadi',
      fa: 'سارا احمدی',
    },
    authorRole: {
      en: 'Frontend Developer',
      fa: 'توسعه‌دهنده فرانت‌اند',
    },
    excerpt: {
      en: 'How feature-based folders, strict TypeScript boundaries, and shared primitives keep multi-team codebases clean.',
      fa: 'چگونه معماری مبتنی بر فیچر، مرزهای دقیق TypeScript و کامپوننت‌های اشتراکی کدبیس‌های تیمی را تمیز نگه می‌دارند.',
    },
    imageUrl: workspaceMd,
    imageThumbUrl: workspaceSm,
    imageAlt: {
      en: 'Laptop workspace for scalable React engineering article',
      fa: 'فضای کاری لپ‌تاپ برای مقاله معماری React',
    },
    visualKind: 'workspace',
  },
  {
    id: 'type-safe-routing-and-data',
    slug: 'type-safe-state-patterns',
    title: {
      en: 'Type-Safe State & Section Contracts',
      fa: 'الگوهای وضعیت و قراردادهای تایپ‌سیف',
    },
    category: {
      en: 'Architecture',
      fa: 'معماری',
    },
    publishedAt: {
      en: 'Nov 10, 2026',
      fa: '۱۹ آبان ۱۴۰۵',
    },
    dateTime: '2026-11-10',
    readTime: {
      en: '5 min read',
      fa: '۵ دقیقه مطالعه',
    },
    authorName: {
      en: 'Arman Rahimi',
      fa: 'آرمان رحیمی',
    },
    authorRole: {
      en: 'Backend Developer',
      fa: 'توسعه‌دهنده بک‌اند',
    },
    excerpt: {
      en: 'Structuring shared data contracts and predictable component state so independent UI modules integrate without friction.',
      fa: 'ساختاردهی قراردادهای داده اشتراکی و وضعیت پیش‌بینی‌پذیر برای هم‌افزایی ماژول‌های رابط کاربری.',
    },
    imageAlt: {
      en: 'Structured code diagram for type-safe state patterns',
      fa: 'نمودار کد برای الگوهای وضعیت تایپ‌سیف',
    },
    visualKind: 'nextjs',
  },
  {
    id: 'design-systems-modern-web',
    slug: 'design-systems-in-modern-web',
    title: {
      en: 'Design Systems in Modern Web',
      fa: 'سیستم‌های طراحی در وب مدرن',
    },
    category: {
      en: 'Design',
      fa: 'طراحی',
    },
    publishedAt: {
      en: 'Nov 02, 2026',
      fa: '۱۱ آبان ۱۴۰۵',
    },
    dateTime: '2026-11-02',
    readTime: {
      en: '7 min read',
      fa: '۷ دقیقه مطالعه',
    },
    authorName: {
      en: 'Nika Farahani',
      fa: 'نیکا فراهانی',
    },
    authorRole: {
      en: 'UI/UX Designer',
      fa: 'طراح UI/UX',
    },
    excerpt: {
      en: 'Crafting dual-theme CSS tokens, intentional typographic scales, and restrained accent hierarchies that age gracefully.',
      fa: 'طراحی توکن‌های CSS دوتمه، مقیاس تایپوگرافی دقیق و سلسله‌مراتب رنگ ماندگار در رابط کاربری.',
    },
    imageAlt: {
      en: 'Editorial design system grid and color token layout',
      fa: 'شبکه سیستم طراحی و چیدمان توکن‌های رنگ',
    },
    visualKind: 'design-system',
  },
  {
    id: 'docker-ci-release-velocity',
    slug: 'docker-ci-release-velocity',
    title: {
      en: 'Fast CI & Docker Builds for Web Teams',
      fa: 'سرعت انتشار بالا با Docker و پایپ‌لاین CI',
    },
    category: {
      en: 'DevOps',
      fa: 'دواپس',
    },
    publishedAt: {
      en: 'Oct 24, 2026',
      fa: '۲ آبان ۱۴۰۵',
    },
    dateTime: '2026-10-24',
    readTime: {
      en: '4 min read',
      fa: '۴ دقیقه مطالعه',
    },
    authorName: {
      en: 'Ali Hosseini',
      fa: 'علی حسینی',
    },
    authorRole: {
      en: 'DevOps Engineer',
      fa: 'مهندس DevOps',
    },
    excerpt: {
      en: 'Keeping GitHub Actions pipelines under 90 seconds using cached Vite layers, multi-stage Dockerfiles, and automated type checks.',
      fa: 'کاهش زمان بیلد GitHub Actions به زیر ۹۰ ثانیه با کش هوشمند Vite و کانتینرهای چندمرحله‌ای Docker.',
    },
    imageAlt: {
      en: 'Automated CI pipeline and Docker build stages diagram',
      fa: 'نمودار مراحل ساخت Docker و پایپ‌لاین خودکار CI',
    },
    visualKind: 'nextjs',
  },
];
