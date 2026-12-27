const path = require('path');
const layersLoader = path.join(__dirname, 'altumLayersLoader.cjs');

module.exports = {
  stories: [
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  staticDirs: [{ from: path.join(__dirname, 'public'), to: '/' }],
  addons: [
    '@storybook/addon-essentials',
  ],
  docs: {
    autodocs: 'tag',
    defaultName: 'Documentation',
  },
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  webpackFinal: async (config) => {
    config.module.rules.push({
      test: /\.(ts|tsx)$/,
      use: [
        {
          loader: require.resolve('ts-loader'),
          options: {
            transpileOnly: true,
          },
        },
      ],
    });

    config.module.rules = config.module.rules.filter((rule) => {
      if (rule && rule.test && rule.test.toString().includes('css')) {
        return false;
      }
      return true;
    });

    config.module.rules.push({
      test: /\.css$/,
      exclude: /\.module\.css$/,
      use: ['style-loader', 'css-loader', layersLoader],
    });

    config.module.rules.push({
      test: /\.module\.css$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            modules: {
              localIdentName: '[name]__[local]--[hash:base64:5]',
            },
          },
        },
        layersLoader,
      ],
    });

    config.resolve.extensions.push('.ts', '.tsx');
    return config;
  },
};
