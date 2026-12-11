# ADR 0025 — `required` and `optional` are sibling `InjectFn`s

- **Status:** Accepted
- **Date:** 2026-12-11
- **Deciders:** core maintainers
- **Tags:** injection, api-design
- **Amends:** ADR 0019 (renames `by`)

## Context

ADR 0019 made `@inject` take one `InjectFn` and added `by(target)` to build the
usual one. `optional(target)` was added later as a **token** wrapper that
resolves `null` on `DependencyNotFoundError`, so injecting an optional
dependency took two calls on two different levels:
`@inject(by(optional(Token)))`. The name `by` also says nothing about what
happens when the dependency is missing, which is the one thing that tells it
apart from `optional`.

## Decision

- `by(target)` is renamed **`required(target)`**. Behaviour is unchanged: it
  resolves `target` from the scope, forwards the runtime args and `lazy`, and
  throws `DependencyNotFoundError` when the dependency is not found.
- `optional(target)` is an **`InjectFn<T | undefined>`** on the same level, built on
  `required(target)`: it returns `undefined` instead of throwing
  `DependencyNotFoundError`; every other error still throws.
  `@inject(optional(Token))` replaces `@inject(by(optional(Token)))`.
- Both live in `lib/injector/MetadataInjector.ts`; `lib/token/optional.ts` is
  removed.

## Consequences

- Breaking: `by` is gone, and `optional(...)` no longer returns a token, so
  `optional(Token).resolve(scope)` becomes `optional(Token)({ scope })`.
- Every parameter reads as a statement of its contract: `required(...)` or
  `optional(...)`. Both compose with `pipe(...)` like any `InjectFn`.
- `optional` yields `undefined`, not `null`, so a missing dependency reads as an
  absent optional parameter (`parent?: IErrorHandler`) and works with default
  values and `?.` the same way.
