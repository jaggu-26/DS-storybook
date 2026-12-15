import type { Preview } from '@storybook/web-components-vite';

// Storybook can't compile Stencil's @Component decorators itself — it needs
// the already-compiled bundle from `npm run build`, same as any other
// consumer. Source-imported here (not dist/) so Vite inlines the tokens'
// @import chain automatically; the component bundle still must be prebuilt.
import '../src/tokens/index.css';
import '../dist/geoserve-design-system/geoserve-design-system.esm.js';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      // Default sort is alphabetical by title segment, which would put
      // "Charts" ahead of "Chips"/"Dropdown"/etc. It belongs last within
      // Components (after TextField), so it's pinned explicitly here.
      storySort: {
        method: '',
        order: [
          'Components',
          [
            'Banners',
            'Badge',
            'Breadcrumb',
            'Button',
            'Chips',
            'Dropdown',
            'Modal',
            'Popover',
            'Side Navigation',
            'Slideout',
            'Table',
            'Tabs',
            'TextField',
            'Charts',
          ],
        ],
      },
    },
  },
};

export default preview;
