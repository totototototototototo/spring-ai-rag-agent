import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@chromatic-com/storybook'
  ],
  framework: {
    name: '@storybook/angular',
    options: {}
  },
  docs: {
    autodocs: 'tag'
  },
  // Sert le dossier tokens/ (thèmes dark/light) à la racine de Storybook ;
  // les feuilles de style sont liées via .storybook/preview-head.html afin
  // d'éviter le pipeline webpack CSS de l'intégration Angular.
  staticDirs: ['../tokens']
};

export default config;
