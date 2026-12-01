---
'@mado/oxlint': minor
---

Always require braces in `curly`. An `if`, `else`, `for`, `while`, or `do` body without braces now produces a warning, including one-line forms such as `if (done) return;`, which were previously allowed.

Disable `typescript/prefer-nullish-coalescing`. Using `||` or `||=` to fall back when a value is an empty string, `0`, or `false` no longer produces a warning.

Disable `typescript/strict-void-return`. Passing an async or value-returning function where a `void` callback is expected, such as an event handler, no longer produces a warning.

Disable `typescript/no-unnecessary-condition` for all files. A condition that is always truthy or always falsy according to its type, or an optional chain on a value that is never nullish, no longer produces a warning in `.ts`, `.tsx`, `.mts`, and `.cts` files.

Disable `typescript/no-unsafe-assignment` for all files. Assigning a value of type `any` no longer produces a warning in `.ts`, `.tsx`, `.mts`, and `.cts` files.

Allow arrow functions in `func-style`. Assigning an arrow function to a variable no longer produces a warning. Function expressions assigned to a variable still do.
