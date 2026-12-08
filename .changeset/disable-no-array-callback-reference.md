---
'@mado/oxlint': patch
---

Disable `unicorn/no-array-callback-reference`. Passing a function reference directly to an array method, such as `items.map(parseItem)` or `items.filter(isValid)`, no longer produces a warning.
