# @mado/oxlint

## 0.14.0

### Minor Changes

- [#79](https://github.com/doinki/mado/pull/79) [`73396f3`](https://github.com/doinki/mado/commit/73396f3dc670623914b51745b11f9ee355868790) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync the built-in rule presets and require oxlint ^1.98.0.

## 0.13.2

### Patch Changes

- [#77](https://github.com/doinki/mado/pull/77) [`53254ff`](https://github.com/doinki/mado/commit/53254ff2c84326c03961217a9a39be40622b2c63) Thanks [@doinki](https://github.com/doinki)! - Resolve JS plugins from `@mado/oxlint` itself instead of from your project. Oxlint no longer fails with `Failed to load JS plugin` when the plugins are not hoisted, such as when pnpm runs with `hoist: false`.

## 0.13.1

### Patch Changes

- [`efd8a4d`](https://github.com/doinki/mado/commit/efd8a4de6453a1d6ed88b930f8ed820413c70e5b) Thanks [@doinki](https://github.com/doinki)! - Disable `unicorn/no-array-callback-reference`. Passing a function reference directly to an array method, such as `items.map(parseItem)` or `items.filter(isValid)`, no longer produces a warning.

## 0.13.0

### Minor Changes

- [`ed6c7a0`](https://github.com/doinki/mado/commit/ed6c7a04404c77be8bb53680fabea762e1d07c3e) Thanks [@doinki](https://github.com/doinki)! - Add the `@mado/oxlint/tailwind` preset for `eslint-plugin-tailwindcss`. Contradicting classnames such as `flex block` now produce an error. Non-canonical spellings, unnecessary arbitrary values, classnames that can be merged into a shorthand, negative arbitrary values written as `-m-[2px]`, a leading `!` important modifier, and classnames that Tailwind CSS does not define now produce a warning. Set `settings.tailwindcss.cssConfigPath` to your Tailwind CSS entry file when you use this preset.

  Add the `@mado/oxlint/tanstack-query` preset for `@tanstack/eslint-plugin-query`. A `queryFn` that uses a variable missing from its `queryKey`, a `QueryClient` created inside a component, and a whole `useMutation` result passed to a React hook dependency array now produce an error. Rest destructuring of a query result now produces a warning.

  Neither preset is part of the default preset, so add them to `extends` to use them.

  Prefer top-level type imports in `import/consistent-type-specifier-style`. An inline type specifier such as `import { type A } from 'x'` now produces a warning. Use `import type { A } from 'x'` instead.

- [#74](https://github.com/doinki/mado/pull/74) [`503ceff`](https://github.com/doinki/mado/commit/503ceff7fe42f18d0abafc30f4e6f0dc7bee9666) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync the built-in rule presets and require oxlint ^1.96.0.

## 0.12.1

### Patch Changes

- [`c718f1b`](https://github.com/doinki/mado/commit/c718f1bfaa4a144c9e82421ed8160cd3f9beb809) Thanks [@doinki](https://github.com/doinki)! - Allow throwing a `Response` in `typescript/only-throw-error`. Throwing a `Response` from a loader or action, as Remix and React Router do, no longer produces an error in `.ts`, `.tsx`, `.mts`, and `.cts` files. This applies to the DOM `Response` and to the global `Response` that `@types/node` declares. Throwing other values that are not `Error` objects still produces an error.

## 0.12.0

### Minor Changes

- [`3bf7ab6`](https://github.com/doinki/mado/commit/3bf7ab65747fe3ee37cab5864668ec4973e3ea23) Thanks [@doinki](https://github.com/doinki)! - Always require braces in `curly`. An `if`, `else`, `for`, `while`, or `do` body without braces now produces a warning, including one-line forms such as `if (done) return;`, which were previously allowed.

  Disable `typescript/prefer-nullish-coalescing`. Using `||` or `||=` to fall back when a value is an empty string, `0`, or `false` no longer produces a warning.

  Disable `typescript/strict-void-return`. Passing an async or value-returning function where a `void` callback is expected, such as an event handler, no longer produces a warning.

  Disable `typescript/no-unnecessary-condition` for all files. A condition that is always truthy or always falsy according to its type, or an optional chain on a value that is never nullish, no longer produces a warning in `.ts`, `.tsx`, `.mts`, and `.cts` files.

  Disable `typescript/no-unsafe-assignment` for all files. Assigning a value of type `any` no longer produces a warning in `.ts`, `.tsx`, `.mts`, and `.cts` files.

  Allow arrow functions in `func-style`. Assigning an arrow function to a variable no longer produces a warning. Function expressions assigned to a variable still do.

## 0.11.0

### Minor Changes

- [#70](https://github.com/doinki/mado/pull/70) [`b1a3a8f`](https://github.com/doinki/mado/commit/b1a3a8ff2305b30366acad78a7bca6c830738929) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync the built-in rule presets and require oxlint ^1.95.0.

## 0.10.0

### Minor Changes

- [`4c85d25`](https://github.com/doinki/mado/commit/4c85d252bc90166381d01c405c3c58e726f8df1e) Thanks [@doinki](https://github.com/doinki)! - Enable the ESLint preset by default. JavaScript and TypeScript files now report errors for dynamic `Function` construction and async Promise executors. The preset prefers function declarations for named functions and arrow functions for anonymous React components.

  Use separate JavaScript and TypeScript rules for thrown values, Promise rejection reasons, and async functions without `await`. Remove duplicate warnings for type imports and wrapped Promise returns. Enable type-aware linting to check for unnecessary `await` and opportunities to use `find`, `includes`, `startsWith`, or `endsWith`.

## 0.9.1

### Patch Changes

- [`d1145bc`](https://github.com/doinki/mado/commit/d1145bc2f8958602297c64bf1347e9afbbe770eb) Thanks [@doinki](https://github.com/doinki)! - Limit warnings for unsafe arguments, assignments, calls, member access, and return values to `.ts`, `.tsx`, `.mts`, and `.cts` files. Disable `typescript/no-unsafe-type-assertion` for all files.

  Allow concise arrow functions to return a `void` expression. Functions explicitly typed to return `void` and callbacks with a contextual `void` return type can also use `return` with a `void` expression.

## 0.9.0

### Minor Changes

- [`7a0b0f8`](https://github.com/doinki/mado/commit/7a0b0f85e864c710f0fdcb3e8fb246645f11736b) Thanks [@doinki](https://github.com/doinki)! - Include the TypeScript preset in the default Oxlint configuration. Duplicate enum values and optional chains followed by a non-null assertion now produce errors. The preset also requires a reason for `@ts-expect-error` and warns about inconsistent type imports and exports.

  With type-aware linting enabled, the preset reports errors for deleting array elements and warns about unsafe uses of `any`, unhandled cases in union switches, and methods used without their `this` binding. Enable these checks with `oxlint --type-aware` or `options.typeAware: true` in your root Oxlint configuration.

## 0.8.0

### Minor Changes

- [`82e60d7`](https://github.com/doinki/mado/commit/82e60d7a3d16f754af9a835c32469e8fcf9e683a) Thanks [@doinki](https://github.com/doinki)! - Include the Unicorn preset in the default Oxlint configuration. It reports errors for recursive getters and setters, filling an array with a shared object, sending a request body with GET or HEAD, and removing an event listener with a new callback. Timer calls must specify a delay, and lint suppression comments must name the rules they disable.

  The preset also warns about array callbacks that receive unintended arguments, errors created without a message, and Node.js built-in imports that omit the `node:` prefix.

## 0.7.0

### Minor Changes

- [`a4d3971`](https://github.com/doinki/mado/commit/a4d39712c99a5be8711cce46e4e34232f7947fb7) Thanks [@doinki](https://github.com/doinki)! - Enable the Vitest preset in the default Oxlint configuration. Focused tests, duplicate test titles, and unhandled asynchronous assertions now produce lint errors.

  The preset prefers `.for` for parameterized tests, `it` inside `describe`, and `test` at the top level. It also warns about explicit imports of Vitest globals. To use global test APIs, set `test.globals` to `true` in Vitest and include `vitest/globals` in your TypeScript `types` list.

## 0.6.0

### Minor Changes

- [`7574efe`](https://github.com/doinki/mado/commit/7574efe19fad9368006b9c2edaf8ab5abc2417ee) Thanks [@doinki](https://github.com/doinki)! - The default `@mado/oxlint` configuration now includes the React preset. Conditional Hook calls, direct mutation of props or state, unconditional state updates during render, and missing list keys are reported as errors.

  The preset also warns about incomplete Hook dependencies, ref access during render, and unused `useMemo` results. It prefers function declarations for named components and requires braces around JSX elements passed as props.

  Import `@mado/oxlint/sort` to use the import, export, object, and type sorting rules on their own.

  The import preset now allows separate named export declarations in the same module.

## 0.5.0

### Minor Changes

- [`a7644fb`](https://github.com/doinki/mado/commit/a7644fb91bdb547d1a5c9148386fc4ab986cfc9e) Thanks [@doinki](https://github.com/doinki)! - The default `@mado/oxlint` configuration now includes the import preset. It reports runtime import cycles as errors and allows cycles formed only by type imports.

  The preset warns about duplicate imports, imports placed after other statements, missing blank lines after imports, and empty named import blocks. It prefers top-level `import type` declarations, grouped named exports, named values for default exports, and default imports written as `import value from './module'`. Duplicate import checks treat different query strings as distinct module requests.

- [`f7826d4`](https://github.com/doinki/mado/commit/f7826d4860895d8b6ecf19a3f48c1802a8d5aa03) Thanks [@doinki](https://github.com/doinki)! - The default `@mado/oxlint` configuration now includes the Node.js and Promise presets.

  The Node.js preset reports errors for reassigning `exports` or calling `new` on `require`. It warns about ignored callback errors, callback calls that may let execution continue, use of `exports` in place of `module.exports`, and paths built by concatenating strings with `__dirname` or `__filename`.

## 0.4.0

### Minor Changes

- [`9a26b93`](https://github.com/doinki/mado/commit/9a26b93eceefaf05a19f7932913b8927685e4577) Thanks [@doinki](https://github.com/doinki)! - The `@mado/oxlint/promise` preset now reports errors when the same execution path calls `resolve` or `reject` more than once, when `new` is used on a static Promise method, or when a Promise method receives the wrong number of arguments.

  The preset also warns about missing returns in `.then()` callbacks, chains that are neither caught nor returned, callbacks invoked inside Promise handlers, redundant `Promise.resolve()` or `Promise.reject()` wrappers, and nonstandard Promise executor parameter names. A final `.then()` callback may omit its return when the chain's result is unused.

## 0.3.0

### Minor Changes

- [`97b254c`](https://github.com/doinki/mado/commit/97b254c4771bfa1e4f2a695ea89ff9a01e23b088) Thanks [@doinki](https://github.com/doinki)! - The shared `@mado/oxlint` configuration now includes the Oxc preset, which flags missing `throw` statements and chained comparisons as errors.

## 0.2.1

### Patch Changes

- [`cbcf54a`](https://github.com/doinki/mado/commit/cbcf54a06f8ceb05434944fd7eb40888ffd5c8c2) Thanks [@doinki](https://github.com/doinki)! - Switch the build from tsup to Rollup and Babel, and add `@babel/runtime` as a dependency so that Babel helpers are imported instead of inlined. The exported configurations are unchanged. The package source has moved to `packages/mado-oxlint`.

## 0.2.0

### Minor Changes

- [`39b4503`](https://github.com/doinki/mado/commit/39b4503f5280ed608ca7dda37d984bc4e0a08017) Thanks [@doinki](https://github.com/doinki)! - Add the `trim/argument` and `trim/class-name` rules from `eslint-plugin-trim` to the base configuration.

## 0.1.0

### Minor Changes

- 74946bc: Add a shared Oxlint configuration with import and code sorting rules, plus separate configuration entry points for each built-in plugin.
