import { Link, useLocation } from '@remix-run/react';
import { useEffect, useRef, useState } from 'react';
import { Monogram } from '~/components/monogram';
import { PixelIcon } from '~/components/pixel-icon';
import { useTheme } from '~/components/theme-provider';
import config from '~/config.json';
import { hasTranslation, localizePath, stripLang, useI18n } from '~/i18n';
import { projects } from '~/projects';
import { Menu } from './menu';
import { socialLinks } from './nav-data';
import styles from './navbar.module.css';

const languages = { en: 'English', es: 'Español' };

export const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef();
  const { toggleTheme } = useTheme();
  const { lang, t, localize } = useI18n();
  const location = useLocation();
  const { pathname } = location;
  const isHome = stripLang(pathname) === '/';
  const nextLang = lang === 'en' ? 'es' : 'en';
  // Fall back to the homepage on pages that aren't translated
  const langPath = hasTranslation(pathname) ? stripLang(pathname) : '/';

  useEffect(() => {
    setOpenMenu(null);
  }, [location]);

  // Close the open menu when interacting with anything else
  useEffect(() => {
    if (!openMenu) return;

    const handleOutside = event => {
      if (!barRef.current.contains(event.target)) setOpenMenu(null);
    };

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);

    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [openMenu]);

  const projectItems = projects.map(({ key }, index) => ({
    label: t.home.projects[key].title,
    url: localize(`/#project-${index + 1}`),
  }));
  const linkItems = socialLinks.map(({ label, url }) => ({ label, url }));
  const pageItems = [
    { label: t.nav.details, url: localize('/#details') },
    { label: t.nav.contact, url: localize('/contact') },
  ];

  const getMenuProps = key => ({
    open: openMenu === key,
    onOpenChange: open => setOpenMenu(open ? key : null),
    // Slide between menus once one of them is open
    onHover: () => openMenu && setOpenMenu(key),
  });

  return (
    <header className={styles.navbar} ref={barRef}>
      <Link
        prefetch="intent"
        to={localize(isHome ? '/#intro' : '/')}
        className={styles.logo}
        aria-label={`${config.name}, ${t.role}`}
      >
        <Monogram />
      </Link>
      <nav className={styles.nav} aria-label={t.nav.menu}>
        {!!projects.length && (
          <Menu
            className={styles.wide}
            label={t.nav.projects}
            groups={[{ items: projectItems }]}
            {...getMenuProps('projects')}
          />
        )}
        {pageItems.map(({ label, url }) => (
          <Link
            key={url}
            prefetch="intent"
            to={url}
            className={styles.link}
            aria-current={url === pathname ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
        <Menu
          className={styles.wide}
          label={t.nav.links}
          groups={[{ items: linkItems }]}
          {...getMenuProps('links')}
        />
        <Menu
          className={styles.narrow}
          label={t.nav.menu}
          groups={[
            ...(projects.length ? [{ label: t.nav.projects, items: projectItems }] : []),
            { items: pageItems },
            { label: t.nav.links, items: linkItems },
          ]}
          {...getMenuProps('all')}
        />
      </nav>
      <Link
        prefetch="intent"
        className={styles.language}
        to={localizePath(langPath, nextLang)}
        lang={nextLang}
        hrefLang={nextLang}
      >
        {languages[nextLang]}
      </Link>
      <button
        type="button"
        className={styles.invert}
        aria-label={t.nav.toggleTheme}
        title={t.nav.toggleTheme}
        onClick={() => toggleTheme()}
      >
        <PixelIcon icon="invert" scale={1.5} />
      </button>
    </header>
  );
};
