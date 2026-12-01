import type { Slide } from '../types/home.types';

export const HERO_SLIDES: readonly Slide[] = [
  {
    id: 'slide-sara',
    memberId: 'sara-ahmadi',
    eyebrow: {
      en: '01 · Frontend Architecture',
      fa: '۰۱ · معماری فرانت‌اند',
    },
    headlineHighlight: {
      en: 'move forward.',
      fa: 'به جلو',
    },
    caption: {
      en: 'Sara Ahmadi leads component architecture, crafting fast, accessible interfaces with strict TypeScript precision.',
      fa: 'سارا احمدی معماری کامپوننت‌ها را هدایت می‌کند و رابط‌های سریع و دسترس‌پذیر با دقت TypeScript می‌سازد.',
    },
    accentHex: '#FF6A00',
    accentSoft: 'rgba(255, 106, 0, 0.24)',
    metricValue: '60fps',
    metricLabel: {
      en: 'UI Interactions',
      fa: 'روانی تعاملات',
    },
  },
  {
    id: 'slide-arman',
    memberId: 'arman-rahimi',
    eyebrow: {
      en: '02 · Backend Systems',
      fa: '۰۲ · سیستم‌های بک‌اند',
    },
    headlineHighlight: {
      en: 'scale cleanly.',
      fa: 'پایدار',
    },
    caption: {
      en: 'Arman Rahimi engineers resilient APIs and clean data contracts that keep every product feature dependable.',
      fa: 'آرمان رحیمی سرویس‌های مقاوم و قراردادهای داده تمیز را برای پایداری کامل محصول مهندسی می‌کند.',
    },
    accentHex: '#FF7A00',
    accentSoft: 'rgba(255, 122, 0, 0.24)',
    metricValue: '99.9%',
    metricLabel: {
      en: 'API Reliability',
      fa: 'پایداری سرویس',
    },
  },
  {
    id: 'slide-nika',
    memberId: 'nika-farahani',
    eyebrow: {
      en: '03 · Product & UI/UX',
      fa: '۰۳ · طراحی محصول و UI/UX',
    },
    headlineHighlight: {
      en: 'feel effortless.',
      fa: 'الهام‌بخش',
    },
    caption: {
      en: 'Nika Farahani shapes visual systems, editorial hierarchy, and human-centered interactions across light and dark modes.',
      fa: 'نیکا فراهانی سیستم بصری، سلسله‌مراتب تایپوگرافی و تعاملات انسان‌محور را در تم تیره و روشن شکل می‌دهد.',
    },
    accentHex: '#FF9D2E',
    accentSoft: 'rgba(255, 157, 46, 0.24)',
    metricValue: 'AA+',
    metricLabel: {
      en: 'Contrast Standard',
      fa: 'استاندارد کنتراست',
    },
  },
  {
    id: 'slide-ali',
    memberId: 'ali-hosseini',
    eyebrow: {
      en: '04 · Cloud & DevOps',
      fa: '۰۴ · ابر و DevOps',
    },
    headlineHighlight: {
      en: 'ship faster.',
      fa: 'چابک',
    },
    caption: {
      en: 'Ali Hosseini streamlines Dockerized builds, automated CI/CD workflows, and rock-solid production releases.',
      fa: 'علی حسینی بیلدهای Docker، جریان‌های خودکار CI/CD و انتشار مطمئن نسخه نهایی را مدیریت می‌کند.',
    },
    accentHex: '#FF6A00',
    accentSoft: 'rgba(255, 106, 0, 0.24)',
    metricValue: '< 90s',
    metricLabel: {
      en: 'CI Release Cycle',
      fa: 'چرخه انتشار CI',
    },
  },
];
