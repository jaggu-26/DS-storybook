// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [{
  ignores: ['dist/**', 'loader/**', 'www/**', 'node_modules/**', '*.d.ts', 'storybook-static/**'],
}, {
  files: ['src/**/*.{ts,tsx}'],
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      project: './tsconfig.json',
      ecmaFeatures: { jsx: true },
    },
  },
  plugins: {
    '@typescript-eslint': tsPlugin,
  },
  rules: {
    ...tsPlugin.configs.recommended.rules,
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-empty-interface': 'off',
  },
}, {
  // Root-level tooling config (outside tsconfig.json's "include": ["src"]) —
  // still needs the TS parser for type annotations like
  // `const config: StorybookConfig = {...}`, but deliberately without
  // `project` (type-aware linting), since these files aren't part of the
  // published package's typechecked source.
  files: ['.storybook/**/*.ts', '*.config.ts', 'vitest-setup.ts'],
  languageOptions: {
    parser: tsParser,
  },
  plugins: {
    '@typescript-eslint': tsPlugin,
  },
  rules: {
    ...tsPlugin.configs.recommended.rules,
  },
}, ...storybook.configs["flat/recommended"]];
