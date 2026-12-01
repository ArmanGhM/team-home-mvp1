import type { Project } from '../types/home.types';
import workspaceMd from '../../../assets/images/studio_workspace_dark_1795910108611-md.webp';
import workspaceSm from '../../../assets/images/studio_workspace_dark_1795910108611-sm.webp';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'techsphere',
    slug: 'techsphere',
    title: 'TechSphere',
    summary: {
      en: 'A modern editorial publishing platform for engineering teams.',
      fa: 'یک پلتفرم مدرن انتشار محتوای فنی برای تیم‌های مهندسی نرم‌افزار.',
    },
    description: {
      en: 'Built with strict TypeScript, server-rendered markdown pipelines, and sub-100ms article navigation for technical publications.',
      fa: 'ساخته‌شده با TypeScript سخت‌گیرانه، پایپ‌لاین مارک‌داون و ناوبری زیر ۱۰۰ میلی‌ثانیه.',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    category: {
      en: 'Publishing Platform',
      fa: 'پلتفرم انتشار',
    },
    imageUrl: workspaceMd,
    imageThumbUrl: workspaceSm,
    imageAlt: {
      en: 'TechSphere editorial publishing platform interface in studio setting',
      fa: 'پیش‌نمایش پلتفرم TechSphere در فضای استودیو',
    },
    visualKind: 'techsphere',
    featured: true,
    liveUrl: '#projects',
    repoUrl: 'https://github.com/prism4-studio/techsphere',
  },
  {
    id: 'devconnect',
    slug: 'devconnect',
    title: 'DevConnect',
    summary: {
      en: 'A collaborative developer hub for code reviews and pair sprints.',
      fa: 'هاب تعاملی توسعه‌دهندگان برای بازبینی کد و اسپرینت‌های تیمی.',
    },
    description: {
      en: 'Streamlines project discovery, contributor profiles, and real-time engineering discussions with crisp dark-first ergonomics.',
      fa: 'یکپارچه‌سازی پروفایل توسعه‌دهندگان و گفتگوهای فنی در محیطی سریع و تیره.',
    },
    technologies: ['TypeScript', 'Vite', 'Node.js'],
    year: '2026',
    category: {
      en: 'Developer Community',
      fa: 'جامعه توسعه‌دهندگان',
    },
    imageAlt: {
      en: 'DevConnect developer hub dark interface preview',
      fa: 'پیش‌نمایش رابط کاربری تیره DevConnect',
    },
    visualKind: 'devconnect',
    featured: true,
    liveUrl: '#projects',
    repoUrl: 'https://github.com/prism4-studio/devconnect',
  },
  {
    id: 'taskflow',
    slug: 'taskflow',
    title: 'TaskFlow',
    summary: {
      en: 'A focused sprint and issue tracker designed for fast product squads.',
      fa: 'مدیریت هوشمند تسک‌ها و اسپرینت‌ها برای تیم‌های چابک محصول.',
    },
    description: {
      en: 'Keyboard-first task orchestration with clean roadmap timelines, milestone pacing, and lightweight workspace filtering.',
      fa: 'مدیریت وظایف با میانبرهای صفحه‌کلید، زمان‌بندی دقیق و فیلتر سریع تسک‌ها.',
    },
    technologies: ['React', 'Vite', 'Docker'],
    year: '2025',
    category: {
      en: 'Productivity Tool',
      fa: 'ابزار بهره‌وری',
    },
    imageAlt: {
      en: 'TaskFlow sprint planner interface visualization',
      fa: 'نمایش رابط برنامه‌ریزی اسپرینت TaskFlow',
    },
    visualKind: 'taskflow',
    featured: true,
    liveUrl: '#projects',
    repoUrl: 'https://github.com/prism4-studio/taskflow',
  },
  {
    id: 'ai-studio',
    slug: 'ai-studio',
    title: 'PRISM Core',
    summary: {
      en: 'A modular component engine and design-token system for web teams.',
      fa: 'موتور کامپوننت ماژولار و سیستم توکن طراحی برای تیم‌های وب.',
    },
    description: {
      en: 'Unifies light and dark theme primitives, accessible interactive patterns, and automated CI preview builds.',
      fa: 'یکپارچه‌سازی توکن‌های تم روشن و تیره، الگوهای دسترس‌پذیر و ساخت خودکار CI.',
    },
    technologies: ['Design Tokens', 'TypeScript', 'GitHub Actions'],
    year: '2026',
    category: {
      en: 'Design Infrastructure',
      fa: 'زیرساخت طراحی',
    },
    imageAlt: {
      en: 'PRISM Core design-token and component matrix visualization',
      fa: 'ماتریس توکن‌های طراحی و کامپوننت‌های PRISM Core',
    },
    visualKind: 'aistudio',
    featured: false,
    liveUrl: '#projects',
    repoUrl: 'https://github.com/prism4-studio/prism-core',
  },
];
