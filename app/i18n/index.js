import { useLocation } from '@remix-run/react';
import { translations } from './translations';

/**
 * Pages that have a Spanish version. Each one needs a matching `routes/es.*` file.
 * Links to any other page always point to the English version.
 */
const translatedPaths = ['/', '/contact'];

export function getLang(pathname) {
  return /^\/es(\/|$)/.test(pathname) ? 'es' : 'en';
}

/**
 * Remove the language prefix and trailing slash from a path
 */
export function stripLang(pathname) {
  return pathname.replace(/^\/es(?=\/|$)/, '').replace(/\/$/, '') || '/';
}

export function hasTranslation(pathname) {
  return translatedPaths.includes(stripLang(pathname));
}

/**
 * Add the language prefix to an internal path, keeping any hash
 */
export function localizePath(path, lang) {
  const [pathname, hash] = path.split('#');
  if (lang === 'en' || !hasTranslation(pathname)) return path;
  return `/es${pathname === '/' ? '' : pathname}${hash ? `#${hash}` : ''}`;
}

export function getTranslations(pathname) {
  return translations[getLang(pathname)];
}

/**
 * Current language based on the url, with its text and a link helper
 */
export function useI18n() {
  const { pathname } = useLocation();
  const lang = getLang(pathname);
  return { lang, t: translations[lang], localize: path => localizePath(path, lang) };
}
