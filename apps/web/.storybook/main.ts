import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import type { StorybookConfig } from '@storybook/nextjs';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../stories/**/*.stories.@(js|jsx|ts|tsx)',
  ],

  addons: [
    // getAbsolutePath('@storybook/addon-links'),
    // getAbsolutePath('@storybook/addon-onboarding'),
    // {
    //   name: getAbsolutePath('@storybook/addon-styling'),
    //   options: {
    //     sass: {
    //       implementation: require('sass'),
    //     },
    //     postCss: {
    //       implementation: require.resolve('postcss'),
    //     },
    //   },
    // },
    getAbsolutePath('@storybook/addon-docs'),
  ],

  framework: {
    name: getAbsolutePath('@storybook/nextjs'),
    options: {},
  },

  // @storybook/nextjs swaps React for the React 19 build bundled with Next.js.
  // The packages support React 18, so use the installed version instead.
  webpackFinal: (config) => {
    const alias = config.resolve?.alias as Record<string, unknown> | undefined;
    for (const name of Object.keys(alias ?? {})) {
      if (/^react(-dom)?(\$|\/|$)/.test(name)) delete alias![name];
    }
    Object.assign(alias ?? {}, {
      react: dirname(require.resolve('react/package.json')),
      'react-dom': dirname(require.resolve('react-dom/package.json')),
    });
    return config;
  },
};
export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}
