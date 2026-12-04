---
'@mado/oxlint': patch
---

Allow throwing a `Response` in `typescript/only-throw-error`. Throwing a `Response` from a loader or action, as Remix and React Router do, no longer produces an error in `.ts`, `.tsx`, `.mts`, and `.cts` files. This applies to the DOM `Response` and to the global `Response` that `@types/node` declares. Throwing other values that are not `Error` objects still produces an error.
