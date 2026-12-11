# Architecture Decision Records

This directory captures the major architectural decisions behind `ts-ioc-container`.
ADRs are written in [MADR](https://adr.github.io/madr/) flavor: each record describes
the **context**, the **decision**, and its **consequences** at the time it was made.

ADRs are append-only. Superseded decisions are marked as such; the original record
is left intact so the historical reasoning remains discoverable.

## Index

| #    | Title                                                                                           | Status   |
| ---- | ----------------------------------------------------------------------------------------------- | -------- |
| 0001 | [Container as a linked list of scopes](0001-container-as-linked-list.md)                        | Accepted |
| 0002 | [Pluggable injector strategies (Metadata / Simple / Proxy)](0002-pluggable-injectors.md)        | Accepted |
| 0003 | [Separate Provider and Registration abstractions](0003-provider-vs-registration.md)             | Accepted |
| 0004 | [Pipe-based composition via ProviderPipe](0004-provider-pipe-composition.md)                    | Accepted |
| 0005 | [Token immutability — chained tokens are new instances](0005-token-immutability.md)             | Accepted |
| 0006 | [Tag-based scoping with separate match and access rules](0006-tag-scoping-and-access.md)        | Accepted |
| 0007 | [Lifecycle hooks via reflect-metadata and opt-in modules](0007-lifecycle-hooks.md)              | Accepted |
| 0008 | [Zero runtime dependencies](0008-zero-runtime-dependencies.md)                                  | Accepted |
| 0009 | [Token taxonomy — Single / Group / Alias / Class / Function / Constant](0009-token-taxonomy.md) | Accepted |
| 0010 | [Generated README from Handlebars source](0010-generated-readme.md)                             | Accepted |
| 0011 | [Specs-driven development workflow](0011-spec-driven-development.md)                            | Accepted |
| 0012 | [Hook registration lives with the domain which raises the event](0012-hook-domains.md)          | Accepted |
| 0013 | [One async-capable hook path, no `Async` variants](0013-one-async-capable-hook-path.md)         | Accepted |
| 0014 | [Hook execution is a strategy, chosen by the caller](0014-hook-execution-strategy.md)           | Accepted |
| 0015 | [One hook per member, combined by higher-order functions](0015-one-hook-per-member.md)          | Accepted |
| 0016 | [The library collects hooks; the caller runs them](0016-collect-hooks-let-the-caller-run-them.md) | Accepted |
| 0017 | [No predefined hook keys or decorators](0017-no-predefined-hook-keys.md)                        | Accepted |
| 0018 | [No hook modules: the container's events are the API](0018-no-hook-modules.md)                  | Accepted |
| 0019 | [`@inject` takes one `InjectFn`; the scope travels inside the options](0019-inject-takes-one-function-scope-in-options.md) | Accepted |
| 0020 | [Agent-readable package and deprecate-before-remove](0020-agent-readable-api-and-deprecation-policy.md) | Proposed |
| 0021 | [Feature flags switch implementations, with a mandatory fallback](0021-feature-flags-with-mandatory-fallback.md) | Accepted |
| 0022 | [Registration discovery happens at build time, outside the container](0022-build-time-registration-discovery.md) | Proposed |
| 0023 | [The bundler CLI is built on the container, like `release-monorepo-semantically`](0023-bundler-cli-framework.md) | Proposed |
| 0024 | [Auto-resolve is a module over an alias, not a core flag](0024-auto-resolve-is-a-module-over-an-alias.md) | Accepted |
| 0025 | [`required` and `optional` are sibling `InjectFn`s](0025-required-and-optional-inject-functions.md) | Accepted |

## Adding a new ADR

1. Copy the most recent file as a template.
2. Use the next sequential number (e.g. `0011-...`).
3. Set status to `Proposed` while under review; flip to `Accepted` once merged.
4. Add a row to the index above.
