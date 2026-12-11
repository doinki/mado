import { fileURLToPath } from 'node:url';

import type { OxlintConfig } from 'oxlint';

export default {
  jsPlugins: [fileURLToPath(import.meta.resolve('eslint-plugin-tailwindcss'))],
  rules: {
    'tailwindcss/classnames-order': 'off',
    'tailwindcss/enforces-canonical-classname': 'warn',
    'tailwindcss/enforces-negative-arbitrary-values': 'warn',
    'tailwindcss/enforces-shorthand': 'warn',
    'tailwindcss/important-modifier-suffix': 'warn',
    'tailwindcss/no-arbitrary-value': 'off',
    'tailwindcss/no-contradicting-classname': 'error',
    'tailwindcss/no-custom-classname': 'warn',
    'tailwindcss/no-unnecessary-arbitrary-value': 'warn',
  },
} satisfies OxlintConfig;
