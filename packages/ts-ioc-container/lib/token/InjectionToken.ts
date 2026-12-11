import { type IContainer, type Tag } from '../container/IContainer';
import { ArgsFn, ResolveOptions } from '../provider/IProvider';
import { Is } from '../utils/basic';
import { DependencyNotFoundError } from '../errors/DependencyNotFoundError';

/**
 * The default `getArgsFn` of every token: the runtime `args` a token is
 * resolved with reach the provider as they are, and `token.args(...)` /
 * `token.argsFn(...)` append after them.
 */
export const forwardArgs: ArgsFn = ({ args = [] }) => args;

/**
 * The scope a token starts resolving from: `s` itself, or - for a token made
 * with `skipThisScope()` - its parent, once per `skipThisScope()` call.
 *
 * @throws {DependencyNotFoundError} when a scope to skip has no parent.
 */
export function startScopeOf(s: IContainer, skipScopes: number): IContainer {
  let scope = s;
  for (let i = 0; i < skipScopes; i++) {
    const parent = scope.getParent();
    if (parent === undefined) {
      throw new DependencyNotFoundError('Cannot skip this scope: it has no parent scope to resolve from.');
    }
    scope = parent;
  }
  return scope;
}

/** Base class of every token: something resolvable from a scope that can be specialized with args, lazy and tags. */
export abstract class InjectionToken<T = any> {
  private readonly tags: Set<Tag>;

  protected constructor(tags: Tag[] = []) {
    this.tags = new Set(tags);
  }

  abstract resolve(s: IContainer, options?: ResolveOptions): T;
  abstract args(...deps: unknown[]): InjectionToken<T>;
  abstract argsFn(getArgsFn: (s: IContainer) => unknown[]): InjectionToken<T>;
  abstract lazy(): InjectionToken<T>;
  abstract addTags(...tags: Tag[]): InjectionToken<T>;
  /**
   * A new token that starts resolving from the parent of the scope it is
   * resolved with, so a scope can reach the implementation it overrides -
   * `@inject(required(IErrorHandlerToken.skipThisScope()))` hands a request-scope
   * handler the application one. Chain it to skip more scopes.
   */
  abstract skipThisScope(): InjectionToken<T>;

  hasTag(tag: Tag): boolean {
    return this.tags.has(tag);
  }

  protected getTags(): Tag[] {
    return [...this.tags];
  }
}

/** Narrows `target` to an {@link InjectionToken}. */
export function isInjectionToken<T = any>(target: unknown): target is InjectionToken<T> {
  return (
    Is.object(target) &&
    'resolve' in target &&
    'args' in target &&
    'argsFn' in target &&
    'lazy' in target &&
    'hasTag' in target &&
    'addTags' in target
  );
}
