import type { Member } from '../types';
import saraMd from '../../assets/images/member_sara_ahmadi_1795910106851-md.webp';
import saraSm from '../../assets/images/member_sara_ahmadi_1795910106851-sm.webp';
import armanMd from '../../assets/images/member_arman_rahimi_1795910107180-md.webp';
import armanSm from '../../assets/images/member_arman_rahimi_1795910107180-sm.webp';
import nikaMd from '../../assets/images/member_nika_farahani_1795910107376-md.webp';
import nikaSm from '../../assets/images/member_nika_farahani_1795910107376-sm.webp';
import aliMd from '../../assets/images/member_ali_hosseini_1795910108077-md.webp';
import aliSm from '../../assets/images/member_ali_hosseini_1795910108077-sm.webp';

export const TEAM_MEMBERS: readonly Member[] = [
  {
    id: 'sara-ahmadi',
    slug: 'sara-ahmadi',
    name: {
      en: 'Sara Ahmadi',
      fa: 'سارا احمدی',
    },
    role: {
      en: 'Frontend Developer',
      fa: 'توسعه‌دهنده فرانت‌اند',
    },
    specialty: {
      en: 'React & Motion',
      fa: 'React و انیمیشن وب',
    },
    shortBio: {
      en: 'Crafts resilient TypeScript component systems, fluid UI choreography, and accessible frontend experiences.',
      fa: 'طراحی سیستم‌های کامپوننت TypeScript، تعاملات روان رابط کاربری و تجربه‌های دسترس‌پذیر وب.',
    },
    avatarUrl: saraMd,
    avatarThumbUrl: saraSm,
    avatarAlt: {
      en: 'Studio portrait of Sara Ahmadi, Frontend Developer at PRISM4',
      fa: 'پرتره استودیویی سارا احمدی، توسعه‌دهنده فرانت‌اند در PRISM4',
    },
    accentColor: '#FF6A00',
    accentGradient: 'from-[#FF6A00]/25 via-[#FF8A1F]/10 to-transparent',
    focusArea: {
      en: 'Design Systems & Web Performance',
      fa: 'سیستم‌های طراحی و کارایی وب',
    },
    socials: {
      github: 'https://github.com/prism4-studio',
      linkedin: 'https://linkedin.com/company/prism4-studio',
      website: 'https://prism4.dev/team/sara-ahmadi',
    },
  },
  {
    id: 'arman-rahimi',
    slug: 'arman-rahimi',
    name: {
      en: 'Arman Rahimi',
      fa: 'آرمان رحیمی',
    },
    role: {
      en: 'Backend Developer',
      fa: 'توسعه‌دهنده بک‌اند',
    },
    specialty: {
      en: 'APIs & Data Layer',
      fa: 'معماری API و لایه داده',
    },
    shortBio: {
      en: 'Architects low-latency APIs, type-safe schemas, and scalable backend services built for reliability.',
      fa: 'معماری سرویس‌های کم‌تاخیر، اسکیماهای تایپ‌سیف و زیرساخت‌های بک‌اند مقیاس‌پذیر.',
    },
    avatarUrl: armanMd,
    avatarThumbUrl: armanSm,
    avatarAlt: {
      en: 'Studio portrait of Arman Rahimi, Backend Developer at PRISM4',
      fa: 'پرتره استودیویی آرمان رحیمی، توسعه‌دهنده بک‌اند در PRISM4',
    },
    accentColor: '#FF7A00',
    accentGradient: 'from-[#FF7A00]/25 via-[#FF6A00]/10 to-transparent',
    focusArea: {
      en: 'API Architecture & Security',
      fa: 'معماری سرویس و امنیت داده',
    },
    socials: {
      github: 'https://github.com/prism4-studio',
      linkedin: 'https://linkedin.com/company/prism4-studio',
      website: 'https://prism4.dev/team/arman-rahimi',
    },
  },
  {
    id: 'nika-farahani',
    slug: 'nika-farahani',
    name: {
      en: 'Nika Farahani',
      fa: 'نیکا فراهانی',
    },
    role: {
      en: 'UI/UX Designer',
      fa: 'طراح UI/UX',
    },
    specialty: {
      en: 'Design Systems',
      fa: 'سیستم‌های طراحی',
    },
    shortBio: {
      en: 'Translates complex product workflows into sharp editorial layouts, disciplined typography, and clear user flows.',
      fa: 'تبدیل جریان‌های پیچیده محصول به چیدمان‌های دقیق، تایپوگرافی استاندارد و تجربه کاربری شفاف.',
    },
    avatarUrl: nikaMd,
    avatarThumbUrl: nikaSm,
    avatarAlt: {
      en: 'Studio portrait of Nika Farahani, UI/UX Designer at PRISM4',
      fa: 'پرتره استودیویی نیکا فراهانی، طراح رابط و تجربه کاربری در PRISM4',
    },
    accentColor: '#FF9D2E',
    accentGradient: 'from-[#FF9D2E]/25 via-[#FF6A00]/10 to-transparent',
    focusArea: {
      en: 'Visual Systems & Interaction Design',
      fa: 'سیستم بصری و طراحی تعامل',
    },
    socials: {
      github: 'https://github.com/prism4-studio',
      linkedin: 'https://linkedin.com/company/prism4-studio',
      website: 'https://prism4.dev/team/nika-farahani',
    },
  },
  {
    id: 'ali-hosseini',
    slug: 'ali-hosseini',
    name: {
      en: 'Ali Hosseini',
      fa: 'علی حسینی',
    },
    role: {
      en: 'DevOps Engineer',
      fa: 'مهندس DevOps',
    },
    specialty: {
      en: 'Cloud & CI/CD',
      fa: 'ابر و پایپ‌لاین CI/CD',
    },
    shortBio: {
      en: 'Automates GitHub Actions pipelines, Dockerized deployments, and zero-downtime release infrastructure.',
      fa: 'خودکارسازی پایپ‌لاین‌های GitHub Actions، استقرار کانتینری Docker و انتشار بدون وقفه.',
    },
    avatarUrl: aliMd,
    avatarThumbUrl: aliSm,
    avatarAlt: {
      en: 'Studio portrait of Ali Hosseini, DevOps Engineer at PRISM4',
      fa: 'پرتره استودیویی علی حسینی، مهندس دواپس در PRISM4',
    },
    accentColor: '#FF6A00',
    accentGradient: 'from-[#FF6A00]/25 via-[#FF9D2E]/10 to-transparent',
    focusArea: {
      en: 'Docker, CI/CD & Observability',
      fa: 'داکر، CI/CD و پایش سیستم',
    },
    socials: {
      github: 'https://github.com/prism4-studio',
      linkedin: 'https://linkedin.com/company/prism4-studio',
      website: 'https://prism4.dev/team/ali-hosseini',
    },
  },
];
