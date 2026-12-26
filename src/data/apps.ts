import type { ImageMetadata } from 'astro';

const iconModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/apps/*.{png,jpg,jpeg,webp}',
  { eager: true }
);

const screenshotModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/screenshots/**/*.{png,jpg,jpeg,webp}',
  { eager: true }
);

export type Platform = 'ios' | 'macos' | 'android' | 'linux';
export type Lang = 'en' | 'ru';

export interface LocalizedParagraphs {
  en: string[];
  ru: string[];
}

export interface Localized { en: string; ru: string; }

export interface App {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: LocalizedParagraphs;
  features: { en: string[]; ru: string[] };
  iconKey: string;
  icon: ImageMetadata;
  platforms: Platform[];
  appStoreId?: string;
  appStoreUrl: string;
}

export const platformNames: Record<Platform, string> = {
  ios: 'iOS', macos: 'macOS', android: 'Android', linux: 'Linux',
};

export function localize(value: Localized, lang: Lang): string {
  return value[lang] || value.en;
}

export function getIcon(key: string): ImageMetadata {
  const path = Object.keys(iconModules).find((p) =>
    p.match(new RegExp(`/${key}\\.(png|jpe?g|webp)$`))
  );
  if (!path) throw new Error(`Icon not found: ${key}`);
  return iconModules[path].default;
}

export function getScreenshots(slug: string): ImageMetadata[] {
  return Object.entries(screenshotModules)
    .filter(([path]) => path.includes(`/screenshots/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}

const rawApps: Omit<App, 'icon'>[] = [
  {
    slug: 'medici-solitaire',
    name: { en: 'Medici Solitaire', ru: 'Пасьянс Медичи' },
    tagline: {
      en: 'Make your wishes come true!',
      ru: 'Реализуй свои желания!',
    },
    description: {
      en: [
        'This application is not a game, and its application lies in the field of esotericism!  It is not known for certain who invented solitaire, but there is information that it was invented by John Dee, an ancient mystic and esotericist, who later taught it to Marie de\' Medici (and in some sources, to Marie Stuart). However, it is possible that he was not the original author, and that solitaire has older origins.',
      'Medici Solitaire is a unique method of alternative adjustment of the perception of events, which allows you to take a fresh look at the world and bring to life the most complex and unlikely projects. It works by changing the usual order of action, which can be applied both to minor events and to those that have important biographical significance. Solitaire is based on a system of 36 general conceptual patterns that serve to describe various situations and actions. For convenience, these templates are presented in the form of 36 playing cards, which attracts the user\'s attention. The possibilities for fulfilling desires that this method opens up are endless. They may relate to material well-being, affect the feelings of other people, or be aimed at personal development. The limitations are only in the creative imagination and moral principles of the person himself. ',
      'More detailed information about solitaire can be found in special workshops and books.'
      ],
      ru: [
    'Данное приложение не является игрой — его применение лежит в области эзотерики! Доподлинно неизвестно, кто именно изобрёл пасьянс, но есть информация, что его изобрёл Джон Ди — древний мистик и эзотерик, а после обучил его Марии Медичи (а в некоторых источниках — Марии Стюарт). Но вероятно, и он не был его автором, а пасьянс имеет более древние корни.',
    'Пасьянс Медичи — это уникальный метод альтернативной настройки восприятия событий, который позволяет по-новому взглянуть на мир и воплотить в жизнь самые сложные и маловероятные проекты. Он работает за счёт изменения привычного порядка действий, что может быть применимо как к незначительным событиям, так и к тем, что имеют важное биографическое значение. В основе пасьянса лежит система из 36 общих понятийных шаблонов, которые служат для описания различных ситуаций и действий. Для удобства эти шаблоны представлены в виде 36 игральных карт.',
    'Возможности для исполнения желаний, которые открывает этот метод, безграничны. Они могут касаться материального благополучия, затрагивать чувства других людей или быть направлены на личностное развитие. Ограничения — лишь в творческом воображении и моральных принципах самого человека. Более подробную информацию о пасьянсе можно найти в специальных практикумах и книгах.',
  ],
    },
    features: {
      en: [
        'Chain calculator — build effective chains from the cards you have',
        'Walk through chains — move step by step through events right in the app',
        'Event diary — record what happens to you throughout the day',
        'Import and share chains with others',
        'Dark theme',
      ],
      ru: [
        'Калькулятор цепочек — стройте эффективные цепочки на основе заданных карт',
        'Прохождение цепочек — проходите события шаг за шагом прямо в приложении',
        'Дневник событий — записывайте то, что происходит с вами в течение дня',
        'Импорт и обмен цепочками',
        'Тёмная тема',
      ],
    },
    iconKey: 'medici-solitaire',
    platforms: ['ios', 'macos'],
    appStoreId: '6480127508',
    appStoreUrl: 'https://apps.apple.com/app/medici-solitaire/id6480127508',
  },
  {
    slug: 'transit',
    name: { en: 'Transit: Lucid Dreams', ru: 'Транзит: Осознанные сновидения' },
    tagline: {
      en: 'Dreams: Diary, Map, Analytics',
      ru: 'Сны: Дневник, Карта, Аналитика',
    },
    description: {
      en: [
        'Transit is a dream journal with analytics and dream cartography. Record your dreams, spot recurring themes, map your dream world, and remember your dreams better. The app works offline.',
        'A lucid dream is a state in which you realize you are dreaming and can influence your actions and surroundings in the dream. Many people think they dont dream, but more often we simply dont remember our dreams well. A dream journal helps you capture details and develop dream memory. And dream cartography lets you map the places where dream events unfold and notice how they connect to each other.',
        'Transit can be used as your main journal or as a complement to a paper one: entries are stored in the app, analytics helps you spot patterns, and the map helps you see the structure of your dream world.'
      ],
      ru: [
        '«Транзит» — дневник сновидений с аналитикой и картографией. Записывайте сны, находите повторяющиеся темы, стройте карту сновиденного мира и лучше запоминайте сновидения. Приложение работает офлайн.',
        'Осознанный сон — это состояние, в котором человек понимает, что спит, и может влиять на свои действия и окружение во сне. Многие считают, что не видят снов, но чаще мы просто плохо их помним. Дневник сновидений помогает сохранять детали и развивать память сновидений. А картография сновидений — наносить на карту места, где разворачиваются события снов, и замечать, как они связаны между собой.',
        '«Транзит» можно использовать как основной дневник или как дополнение к бумажному: записи сохраняются в приложении, аналитика помогает замечать закономерности, а карта — видеть структуру сновиденного мира.'
      ],
    },
    features: {
      en: [
        'Dream journal — capture dreams before they fade',
        'Cartography – draw maps of dreams',
        'Analytics — find recurring themes and patterns',
        'Improve dream recall through consistent practice',
        'Works fully offline',
        'Export to PDF',
        'Dark theme',
      ],
      ru: [
        'Дневник сновидений — записывайте сны, пока они не забылись',
        'Картография – рисуйте карты сновидений',
        'Аналитика — находите повторяющиеся темы и паттерны',
        'Улучшайте запоминание снов с регулярной практикой',
        'Полностью работает офлайн',
        'Экспорт в PDF',
        'Тёмная тема',
      ],
    },
    iconKey: 'transit',
    platforms: ['ios'],
    appStoreId: '6829778670',
    appStoreUrl: 'https://apps.apple.com/app/id6829778670',
  },
];

export const apps: App[] = rawApps.map((a) => ({ ...a, icon: getIcon(a.iconKey) }));
export const getAppBySlug = (slug: string) => apps.find((a) => a.slug === slug);