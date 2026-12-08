---
'@mado/oxlint': minor
---

Add the `@mado/oxlint/tailwind` preset for `eslint-plugin-tailwindcss`. Contradicting classnames such as `flex block` now produce an error. Non-canonical spellings, unnecessary arbitrary values, classnames that can be merged into a shorthand, negative arbitrary values written as `-m-[2px]`, a leading `!` important modifier, and classnames that Tailwind CSS does not define now produce a warning. Set `settings.tailwindcss.cssConfigPath` to your Tailwind CSS entry file when you use this preset.

Add the `@mado/oxlint/tanstack-query` preset for `@tanstack/eslint-plugin-query`. A `queryFn` that uses a variable missing from its `queryKey`, a `QueryClient` created inside a component, and a whole `useMutation` result passed to a React hook dependency array now produce an error. Rest destructuring of a query result now produces a warning.

Neither preset is part of the default preset, so add them to `extends` to use them.

Prefer top-level type imports in `import/consistent-type-specifier-style`. An inline type specifier such as `import { type A } from 'x'` now produces a warning. Use `import type { A } from 'x'` instead.
