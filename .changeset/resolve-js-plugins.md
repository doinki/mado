---
'@mado/oxlint': patch
---

Resolve JS plugins from `@mado/oxlint` itself instead of from your project. Oxlint no longer fails with `Failed to load JS plugin` when the plugins are not hoisted, such as when pnpm runs with `hoist: false`.
