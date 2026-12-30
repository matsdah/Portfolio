import chompChamps from '~/assets/chomp-champs.jpg';
import estoiSocksLarge from '~/assets/estoisocks-large.jpg';
import estoiSocks from '~/assets/estoisocks.jpg';
import massOs from '~/assets/mass-os.png';
import sleepLabLarge from '~/assets/sleep-lab-large.jpg';
import sleepLab from '~/assets/sleep-lab.jpg';

/**
 * Projects shown on the homepage, in order. The projects menu is
 * hidden while this is empty.
 *
 * Text is looked up by `key` in `home.projects` in ~/i18n/translations, as
 * `{ title, description, facts, alt }` for each language. Images are 16:10 screenshots,
 * with `color: false` if they are already black and white, which hides the color checkbox.
 */
export const projects = [
  {
    key: 'sleepLab',
    link: 'https://github.com/matsdah/Programa-Laboratorio-De-Sueno-y-Memoria-ITBA',
    image: { src: sleepLab, srcSet: `${sleepLab} 1280w, ${sleepLabLarge} 2560w` },
  },
  {
    key: 'massOs',
    link: 'https://github.com/matsdah/MASS-OS',
    image: { src: massOs, srcSet: `${massOs} 1280w`, color: false },
  },
  {
    key: 'chompChamps',
    link: 'https://github.com/matsdah/Chomp-Champs',
    image: { src: chompChamps, srcSet: `${chompChamps} 1280w` },
  },
  {
    key: 'estoiSocks',
    link: 'https://github.com/matsdah/EstoiSOCKS',
    image: { src: estoiSocks, srcSet: `${estoiSocks} 1280w, ${estoiSocksLarge} 2560w` },
  },
];
