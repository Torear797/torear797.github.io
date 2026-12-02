export const languages = {
  en: 'English',
  ru: 'Русский',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.apps': 'Apps',
    'nav.support': 'Support',
    'meta.home.title': 'Torear — Independent Developer',
    'meta.home.description':
      'Independent developer crafting small, thoughtful apps: Medici Solitaire for intention-setting and Transit for dream journaling.',
    'hero.overline': 'Independent Developer',
    'hero.title': 'Apps for mindfulness and self-discovery.',
    'hero.subtitle':
      'Small tools for exploring intention and dreams.',
    'apps.heading': 'Apps',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy',
    'footer.support': 'Support',
    'app.back': 'All apps',
'app.about': 'About',
'app.features': 'Features',
'app.privacy': 'Privacy Policy',
'app.support': 'Support',
'download.ios': 'Download on the App Store',
'download.macos': 'Download on the Mac App Store',
'download.android': 'Get it on Google Play',
'download.linux': 'Download for Linux',
'support.title': 'Support',
'support.email': 'Email',
'support.telegram': 'Telegram',
'support.subtitle': 'If you have any questions, suggestions, or suggestions, you can use the feedback below:',
'support.email.label': 'Email',
'support.email.value': 'm.apps.support@icloud.com',
'support.telegram.label': 'Telegram',
'support.telegram.value': '@medici_solitaire_support',
'support.telegram.hint': 'The fastest way to get a reply',
'support.donate.title': 'Support the developer',
'support.donate.text': 'If you find the apps useful, you can leave a tip',
'support.donate.button': 'Leave a tip',
'support.back': 'All apps',
'footer.donate': 'Support the developer',
  },
  ru: {
    'nav.apps': 'Приложения',
    'nav.support': 'Поддержка',
    'meta.home.title': 'Torear — Независимый разработчик',
    'meta.home.description':
      'Независимый разработчик небольших вдумчивых приложений: Пасьянс Медичи для работы с намерением и Транзит для дневника сновидений.',
    'hero.overline': 'Независимый разработчик',
    'hero.title': 'Приложения для осознанности и самопознания.',
    'hero.subtitle':
      'Небольшие инструменты для работы с намерением и сновидениями.',
    'apps.heading': 'Приложения',
    'footer.rights': 'Все права защищены.',
    'footer.privacy': 'Конфиденциальность',
    'footer.support': 'Поддержка',
    'app.back': 'Все приложения',
'app.about': 'О приложении',
'app.features': 'Возможности',
'app.privacy': 'Политика конфиденциальности',
'app.support': 'Поддержка',
'download.ios': 'Загрузить в App Store',
'download.macos': 'Загрузить в Mac App Store',
'download.android': 'Скачать в Google Play',
'download.linux': 'Скачать для Linux',
'support.title': 'Поддержка',
'support.subtitle': 'Если у вас есть вопросы, пожелания и предложения, вы можете воспользоваться обратной связью ниже:',
'support.email': 'Электронная почта',
'support.telegram': 'Telegram',
'support.email.label': 'Электронная почта',
'support.email.value': 'm.apps.support@icloud.com',
'support.telegram.label': 'Telegram',
'support.telegram.value': '@medici_solitaire_support',
'support.telegram.hint': 'Самый быстрый способ получить ответ',
'support.donate.title': 'Поддержать разработчика',
'support.donate.text': 'Если приложения вам полезны, вы можете оставить чаевые',
'support.donate.button': 'Оставить чаевые',
'support.back': 'Все приложения',
'footer.donate': 'Поддержать разработчика',
  },
} as const;

export type UIKey = keyof typeof ui[typeof defaultLang];