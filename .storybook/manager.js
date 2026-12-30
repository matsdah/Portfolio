import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.light,
    brandImage: './icon.svg',
    brandTitle: 'Mateo Andrioli Components',
    brandUrl: 'https://mateoandrioli.pages.dev',
  },
});
