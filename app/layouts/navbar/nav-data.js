import config from '~/config.json';

// Links without a URL are hidden until one is added in config.json
export const socialLinks = [
  {
    label: 'GitHub',
    url: `https://github.com/${config.github}`,
  },
  {
    label: 'LinkedIn',
    url: config.linkedin,
  },
  {
    label: 'Spotify',
    url: config.spotify,
  },
  {
    label: 'Instagram',
    url: config.instagram,
  },
].filter(({ url }) => url);
