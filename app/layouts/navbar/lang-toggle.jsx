import { Link, useLocation } from '@remix-run/react';
import { hasTranslation, localizePath, stripLang, useI18n } from '~/i18n';
import styles from './lang-toggle.module.css';

const names = { en: 'English', es: 'Español' };

export const LangToggle = ({ isMobile, ...rest }) => {
  const { pathname } = useLocation();
  const { lang } = useI18n();
  const nextLang = lang === 'en' ? 'es' : 'en';
  // Fall back to the homepage on pages that aren't translated
  const path = hasTranslation(pathname) ? stripLang(pathname) : '/';

  return (
    <Link
      unstable_viewTransition
      prefetch="intent"
      className={styles.toggle}
      data-mobile={isMobile}
      to={localizePath(path, nextLang)}
      lang={nextLang}
      hrefLang={nextLang}
      aria-label={`${nextLang.toUpperCase()}: ${names[nextLang]}`}
      {...rest}
    >
      {nextLang.toUpperCase()}
    </Link>
  );
};
