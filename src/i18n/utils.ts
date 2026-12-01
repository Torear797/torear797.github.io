import { defaultLang, ui, type Lang, type UIKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first in ui) return first as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key]
      ?? ui[defaultLang][key];
  };
}

/** Добавляет языковой префикс к «логическому» пути. */
export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  if (lang === defaultLang) return clean || '/';
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Преобразует путь текущего языка в путь другого языка. */
export function getAlternatePath(path: string, fromLang: Lang, toLang: Lang): string {
  if (fromLang === toLang) return path;

  let logical = path;
  if (fromLang !== defaultLang) {
    logical = path.replace(new RegExp(`^/${fromLang}`), '') || '/';
  }

  if (toLang === defaultLang) return logical;
  return logical === '/' ? `/${toLang}/` : `/${toLang}${logical}`;
}