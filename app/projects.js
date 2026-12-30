/**
 * Projects shown on the homepage, in order. The projects section and its navbar link
 * are hidden while this is empty.
 *
 * Text is looked up by `key` in `home.projects` in ~/i18n/translations, as
 * `{ title, description, alt }` for each language. Example entry:
 *
 * {
 *   key: 'myProject',
 *   link: 'https://example.com',
 *   model: {
 *     type: 'laptop', // or 'phone', which needs two textures
 *     textures: [{ srcSet: `${image} 1280w, ${imageLarge} 2560w`, placeholder }],
 *   },
 * }
 */
export const projects = [];
