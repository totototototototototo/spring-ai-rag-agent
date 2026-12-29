import type { Preview } from '@storybook/angular';
import '../tokens/themes.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f0f1f7' },
        { name: 'dark', value: '#121119' }
      ]
    }
  },
  globalTypes: {
    theme: {
      description: 'Thème de l’app',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' }
        ],
        dynamicTitle: true
      }
    }
  },
  decorators: [
    (story, context) => {
      const theme = context.globals.theme as string;
      document.documentElement.setAttribute('data-theme', theme);
      return story();
    }
  ]
};

export default preview;
