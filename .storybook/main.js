const config = {
  stories: [
    '../www/**/*.mdx',
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../icons/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],

  addons: ['@storybook/addon-links', '@storybook/addon-a11y', '@storybook/addon-docs'],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  staticDirs: ['../www/assets'],

  features: {
    docgenServer: false,
  },

  typescript: {
    reactDocgen: 'react-docgen',
  },

  storySorts: [
    {
      order: [
        'Getting Started',
        ['Introduction', 'Installation', 'Contributing'],
        'Design System',
        ['Design Guide', 'Usage', 'Colors', 'Typography', 'Border'],
        'Components',
        'Pending Review',
      ],
    },
  ],
};

export default config;
