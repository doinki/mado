import { globSync } from 'node:fs';
import { basename } from 'node:path';

import { defineConfig } from '../../rollup.base.js';

export default defineConfig({
  babel: { presets: [['@babel/preset-env', { browserslistEnv: 'node', bugfixes: true }], '@babel/preset-typescript'] },
  input: Object.fromEntries(globSync('src/*.ts').map((file) => [basename(file, '.ts'), file])),
  plugins: [
    {
      // CommonJS has no `import.meta.resolve`, so the CommonJS build resolves plugins with `require.resolve` instead.
      name: 'import-meta-resolve',
      resolveImportMeta(property, { format }) {
        return property === 'resolve' && format === 'cjs'
          ? `((specifier) => require('node:url').pathToFileURL(require.resolve(specifier)).href)`
          : null;
      },
    },
  ],
  sourcemap: false,
});
