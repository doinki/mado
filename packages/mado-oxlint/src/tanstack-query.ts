import { fileURLToPath } from 'node:url';

import type { OxlintConfig } from 'oxlint';

export default {
  jsPlugins: [fileURLToPath(import.meta.resolve('@tanstack/eslint-plugin-query'))],
  rules: {
    '@tanstack/query/exhaustive-deps': 'error',
    '@tanstack/query/infinite-query-property-order': 'off',
    '@tanstack/query/mutation-property-order': 'off',
    '@tanstack/query/no-rest-destructuring': 'warn',
    '@tanstack/query/no-unstable-deps': 'error',
    '@tanstack/query/no-void-query-fn': 'off',
    '@tanstack/query/prefer-query-options': 'off',
    '@tanstack/query/stable-query-client': 'error',
  },
} satisfies OxlintConfig;
