import config from '~/config.json';
import { projects } from '~/projects';

// Labels are looked up by key in `nav` in ~/i18n/translations
export const navLinks = [
  ...(projects.length ? [{ key: 'projects', pathname: '/#project-1' }] : []),
  {
    key: 'details',
    pathname: '/#details',
  },
  {
    key: 'contact',
    pathname: '/contact',
  },
];

// Links without a URL are hidden until one is added in config.json
export const socialLinks = [
  {
    label: 'GitHub',
    url: `https://github.com/${config.github}`,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    url: config.linkedin,
    icon: 'linkedin',
  },
  {
    label: 'Spotify',
    url: config.spotify,
    icon: 'spotify',
  },
  {
    label: 'Instagram',
    url: config.instagram,
    icon: 'instagram',
  },
].filter(({ url }) => url);
