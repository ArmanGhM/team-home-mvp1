import type { Language, SectionKey } from '../types';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    team: string;
    projects: string;
    blog: string;
    contact: string;
    joinTeam: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
  };
  sections: Record<SectionKey, string>;
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineHighlightStatic: string;
    headlinePersianFull?: {
      prefix: string;
      highlight: string;
      suffix: string;
    };
    subtitle: string;
    exploreWork: string;
    watchStory: string;
    stats: {
      membersValue: string;
      membersLabel: string;
      projectsValue: string;
      projectsLabel: string;
      dreamsValue: string;
      dreamsLabel: string;
      goalValue: string;
      goalLabel: string;
    };
    slider: {
      regionLabel: string;
      prevSlide: string;
      nextSlide: string;
      pauseAutoplay: string;
      resumeAutoplay: string;
      autoLabel: string;
      pausedLabel: string;
      paginationLabel: string;
    };
  };
  storyModal: {
    title: string;
    description: string;
    closeLabel: string;
    closeButton: string;
    exploreProjects: string;
  };
  about: {
    kicker: string;
    titlePart1: string;
    titleHighlight1: string;
    titlePart2: string;
    titleHighlight2: string;
    description: string;
    learnMore: string;
    sculptureCaptionLabel: string;
    sculptureCaptionText: string;
    pillars: {
      innovative: { title: string; description: string };
      collaborative: { title: string; description: string };
      growth: { title: string; description: string };
    };
  };
  team: {
    kicker: string;
    titlePart1: string;
    titleHighlight1: string;
    titleConnector: string;
    titleHighlight2: string;
    viewAll: string;
    detailsAriaPrefix: string;
    modalFocusLabel: string;
    closeModal: string;
  };
  projects: {
    kicker: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    viewAll: string;
    showFeatured: string;
    stackLabel: string;
    repoLabel: string;
    closeModal: string;
  };
  blog: {
    kicker: string;
    title: string;
    viewAll: string;
    showLess: string;
    byPrefix: string;
    readMore: string;
    closeModal: string;
  };
  contact: {
    kicker: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    location: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      responseHint: string;
      submit: string;
      successTitlePrefix: string;
      successBody: string;
      sendAnother: string;
      errors: {
        name: string;
        emailRequired: string;
        emailInvalid: string;
        message: string;
      };
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    meta: {
      title: 'PRISM4 — Digital Product Studio',
      description:
        'PRISM4 Digital Product Studio — A collaborative team of developers, designers, and problem solvers building modern web experiences.',
    },
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      team: 'Team',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
      joinTeam: 'Join Our Team',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      switchLanguage: 'Switch language to Persian',
    },
    sections: {
      home: 'Home',
      about: 'About',
      team: 'Team',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
    },
    hero: {
      badge: 'Welcome to PRISM4',
      headlineLine1: 'We build digital',
      headlineLine2: 'experiences that',
      headlineHighlightStatic: 'move forward.',
      subtitle:
        'A passionate team of developers, designers, and problem solvers, building innovative web solutions.',
      exploreWork: 'Explore Our Work',
      watchStory: 'Watch Our Story',
      stats: {
        membersValue: '4',
        membersLabel: 'Team Members',
        projectsValue: '12+',
        projectsLabel: 'Projects',
        dreamsValue: '∞',
        dreamsLabel: 'Big Dreams',
        goalValue: '1 Goal',
        goalLabel: 'A Better Web',
      },
      slider: {
        regionLabel: 'PRISM4 team showcase slider',
        prevSlide: 'Previous slide',
        nextSlide: 'Next slide',
        pauseAutoplay: 'Pause slide autoplay',
        resumeAutoplay: 'Resume slide autoplay',
        autoLabel: 'Auto',
        pausedLabel: 'Paused',
        paginationLabel: 'Slide pagination',
      },
    },
    storyModal: {
      title: 'Four specialists. One studio vision.',
      description:
        'PRISM4 started as a four-person engineering and product design collective with a shared principle: modern web software should feel crisp, reliable, and intentional down to every pixel and API boundary.',
      closeLabel: 'Close studio story',
      closeButton: 'Close',
      exploreProjects: 'Explore Projects',
    },
    about: {
      kicker: 'About PRISM4',
      titlePart1: 'A team driven by ',
      titleHighlight1: 'curiosity',
      titlePart2: ' and ',
      titleHighlight2: 'creativity',
      description:
        'PRISM4 is a team of developers and designers building modern digital experiences, learning together and solving complex problems.',
      learnMore: 'Learn More',
      sculptureCaptionLabel: 'Studio Principle',
      sculptureCaptionText: 'Clarity through structure and craft.',
      pillars: {
        innovative: {
          title: 'Innovative Solutions',
          description:
            'Modern React, TypeScript, and clean system architecture engineered for real speed.',
        },
        collaborative: {
          title: 'Collaborative Team',
          description:
            'Design, frontend, backend, and DevOps working together from day one.',
        },
        growth: {
          title: 'Continuous Growth',
          description:
            'Iterative shipping, automated testing, and measurable quality in every sprint.',
        },
      },
    },
    team: {
      kicker: 'Meet Our Team',
      titlePart1: 'A talented team of ',
      titleHighlight1: 'developers',
      titleConnector: ' & ',
      titleHighlight2: 'designers',
      viewAll: 'Meet the Quartet',
      detailsAriaPrefix: 'View details for',
      modalFocusLabel: 'Core Discipline',
      closeModal: 'Close profile',
    },
    projects: {
      kicker: 'Featured Projects',
      titlePart1: 'Explore our ',
      titleHighlight: 'innovative',
      titlePart2: ' projects.',
      viewAll: 'View All Projects',
      showFeatured: 'Show Featured Only',
      stackLabel: 'Technology Stack',
      repoLabel: 'View Repository',
      closeModal: 'Close project preview',
    },
    blog: {
      kicker: 'Latest Articles',
      title: 'Insights, tips and stories from our journey.',
      viewAll: 'View All Articles',
      showLess: 'Show Latest 3',
      byPrefix: 'By',
      readMore: 'Read More',
      closeModal: 'Close article preview',
    },
    contact: {
      kicker: "Let's Connect",
      titlePart1: "Let's build something ",
      titleHighlight: 'great together.',
      subtitle: "Have a question or want to collaborate? We'd love to hear from you.",
      location: 'Tehran, Iran · Remote Friendly',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your Name',
        emailLabel: 'Email',
        emailPlaceholder: 'Your Email',
        messageLabel: 'Message',
        messagePlaceholder: 'Your Message',
        responseHint: 'Typical response within one business day.',
        submit: 'Send Message',
        successTitlePrefix: 'Message received,',
        successBody:
          'Thank you for reaching out to PRISM4. Our team will review your note and reply at the email address you provided.',
        sendAnother: 'Send Another Message',
        errors: {
          name: 'Please enter your name (at least 2 characters).',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          message: 'Please share a brief message (at least 10 characters).',
        },
      },
    },
    footer: {
      tagline: 'Together, we build more.',
      copyright: '© 2026 PRISM4. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  fa: {
    meta: {
      title: 'PRISM4 — استودیو محصولات دیجیتال',
      description:
        'استودیو محصولات دیجیتال PRISM4 — تیمی از توسعه‌دهندگان، طراحان و حل‌کنندگان مسئله برای ساخت تجربه‌های وب مدرن.',
    },
    skipToContent: 'پرش به محتوای اصلی',
    nav: {
      home: 'خانه',
      about: 'درباره ما',
      team: 'تیم',
      projects: 'پروژه‌ها',
      blog: 'وبلاگ',
      contact: 'تماس با ما',
      joinTeam: 'به تیم ما بپیوندید',
      openMenu: 'باز کردن منوی ناوبری',
      closeMenu: 'بستن منوی ناوبری',
      switchToLight: 'تغییر به حالت روشن',
      switchToDark: 'تغییر به حالت تاریک',
      switchLanguage: 'تغییر زبان به انگلیسی',
    },
    sections: {
      home: 'خانه',
      about: 'درباره ما',
      team: 'تیم',
      projects: 'پروژه‌ها',
      blog: 'وبلاگ',
      contact: 'تماس',
    },
    hero: {
      badge: 'به PRISM4 خوش آمدید',
      headlineLine1: 'ما تجربه‌های دیجیتال را',
      headlineLine2: 'با کیفیت و سرعت',
      headlineHighlightStatic: 'به جلو می‌بریم.',
      headlinePersianFull: {
        prefix: 'ما تجربه‌های دیجیتال را ',
        highlight: 'به جلو',
        suffix: ' می‌بریم.',
      },
      subtitle:
        'تیمی پرشور از توسعه‌دهندگان و طراحان که در حال ساخت راه‌حل‌های نوآورانه و دقیق وب هستند.',
      exploreWork: 'مشاهده پروژه‌ها',
      watchStory: 'تماشای داستان ما',
      stats: {
        membersValue: '۴',
        membersLabel: 'عضو تیم',
        projectsValue: '۱۲+',
        projectsLabel: 'پروژه',
        dreamsValue: '∞',
        dreamsLabel: 'رویاهای بزرگ',
        goalValue: '۱ هدف',
        goalLabel: 'وب بهتر',
      },
      slider: {
        regionLabel: 'اسلایدر معرفی اعضای تیم PRISM4',
        prevSlide: 'اسلاید قبلی',
        nextSlide: 'اسلاید بعدی',
        pauseAutoplay: 'توقف پخش خودکار اسلایدر',
        resumeAutoplay: 'ادامه پخش خودکار اسلایدر',
        autoLabel: 'خودکار',
        pausedLabel: 'متوقف',
        paginationLabel: 'صفحه‌بندی اسلایدر',
      },
    },
    storyModal: {
      title: 'چهار متخصص. یک چشم‌انداز مشترک.',
      description:
        'PRISM4 به‌عنوان یک جمع چهارنفره مهندسی و طراحی محصول شکل گرفت؛ با این باور که نرم‌افزارهای وب مدرن باید در هر پیکسل و معماری کد، سریع، شفاف و قابل اتکا باشند.',
      closeLabel: 'بستن داستان استودیو',
      closeButton: 'بستن',
      exploreProjects: 'مشاهده پروژه‌ها',
    },
    about: {
      kicker: 'درباره PRISM4',
      titlePart1: 'تیمی با ',
      titleHighlight1: 'انگیزه',
      titlePart2: ' و ',
      titleHighlight2: 'خلاقیت',
      description:
        'PRISM4 تیمی از توسعه‌دهندگان و طراحان است که با هم یاد می‌گیرند، مسائل پیچیده را حل می‌کنند و تجربه‌های دیجیتال مدرن می‌سازند.',
      learnMore: 'بیشتر بدانید',
      sculptureCaptionLabel: 'اصل استودیو',
      sculptureCaptionText: 'شفافیت از طریق ساختار و دقت.',
      pillars: {
        innovative: {
          title: 'راه‌حل‌های نوآورانه',
          description:
            'معماری تمیز با React و TypeScript مدرن، مهندسی‌شده برای سرعت و پایداری واقعی.',
        },
        collaborative: {
          title: 'تیم همکاری‌محور',
          description:
            'طراحی، فرانت‌اند، بک‌اند و دواپس از روز نخست در کنار هم حرکت می‌کنند.',
        },
        growth: {
          title: 'رشد مداوم',
          description:
            'تحویل مرحله‌به‌مرحله، تست خودکار و ارتقای مستمر کیفیت در هر اسپرینت.',
        },
      },
    },
    team: {
      kicker: 'با تیم ما آشنا شوید',
      titlePart1: 'تیمی توانمند از ',
      titleHighlight1: 'توسعه‌دهندگان',
      titleConnector: ' و ',
      titleHighlight2: 'طراحان',
      viewAll: 'معرفی تیم چهارنفره',
      detailsAriaPrefix: 'مشاهده پروفایل',
      modalFocusLabel: 'حوزه تخصصی',
      closeModal: 'بستن پروفایل',
    },
    projects: {
      kicker: 'پروژه‌های منتخب',
      titlePart1: 'کشف پروژه‌های ',
      titleHighlight: 'نوآورانه',
      titlePart2: ' ما.',
      viewAll: 'مشاهده همه پروژه‌ها',
      showFeatured: 'نمایش آثار منتخب',
      stackLabel: 'فناوری‌های استفاده‌شده',
      repoLabel: 'مشاهده مخزن کد',
      closeModal: 'بستن پیش‌نمایش پروژه',
    },
    blog: {
      kicker: 'آخرین مقاله‌ها',
      title: 'بینش‌ها، نکات و داستان‌هایی از مسیر ما.',
      viewAll: 'مشاهده همه مقاله‌ها',
      showLess: 'نمایش ۳ مقاله اخیر',
      byPrefix: 'نویسنده:',
      readMore: 'خواندن بیشتر',
      closeModal: 'بستن مقاله',
    },
    contact: {
      kicker: 'ارتباط با ما',
      titlePart1: 'بیایید با هم ',
      titleHighlight: 'چیز بزرگی بسازیم.',
      subtitle: 'سوالی دارید یا قصد همکاری دارید؟ خوشحال می‌شویم از شما بشنویم.',
      location: 'تهران، ایران · آماده همکاری ریموت',
      form: {
        nameLabel: 'نام',
        namePlaceholder: 'نام شما',
        emailLabel: 'ایمیل',
        emailPlaceholder: 'ایمیل شما',
        messageLabel: 'پیام',
        messagePlaceholder: 'پیام شما',
        responseHint: 'پاسخ‌گویی معمولاً در کمتر از یک روز کاری.',
        submit: 'ارسال پیام',
        successTitlePrefix: 'پیام شما دریافت شد،',
        successBody:
          'از تماس شما با PRISM4 سپاسگزاریم. تیم ما پیام شما را بررسی کرده و به ایمیل ثبت‌شده پاسخ می‌دهد.',
        sendAnother: 'ارسال پیام دیگر',
        errors: {
          name: 'لطفاً نام خود را وارد کنید (حداقل ۲ کاراکتر).',
          emailRequired: 'لطفاً نشانی ایمیل خود را وارد کنید.',
          emailInvalid: 'لطفاً یک نشانی ایمیل معتبر وارد کنید.',
          message: 'لطفاً پیام کوتاهی بنویسید (حداقل ۱۰ کاراکتر).',
        },
      },
    },
    footer: {
      tagline: 'با هم، بیشتر می‌سازیم.',
      copyright: '© ۱۴۰۵ PRISM4. تمامی حقوق محفوظ است.',
      backToTop: 'بازگشت به بالا',
    },
  },
};
