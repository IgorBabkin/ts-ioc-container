import { IContainer } from '../container/IContainer';
import { forwardArgs, InjectionToken, startScopeOf } from './InjectionToken';
import { type constructor, Serializable } from '../utils/basic';
import { ArgsFn, ResolveOptions } from '../provider/IProvider';

/** A token for a class: resolves it through the scope's injector. `toToken(Class)` creates one. */
export class ClassToken<T = any> extends InjectionToken<T> implements Serializable {
  private readonly _getArgsFn: ArgsFn;
  private readonly _isLazy: boolean;
  private readonly _skipScopes: number;

  constructor(
    private readonly target: constructor<T>,
    {
      getArgsFn = forwardArgs,
      isLazy = false,
      tags = [],
      skipScopes = 0,
    }: { getArgsFn?: ArgsFn; isLazy?: boolean; tags?: string[]; skipScopes?: number } = {},
  ) {
    super(tags);
    this._getArgsFn = getArgsFn;
    this._isLazy = isLazy;
    this._skipScopes = skipScopes;
  }

  select<R>(fn: (target: T) => R) {
    return (s: IContainer) => fn(this.resolve(s));
  }

  /**
   * @throws {DependencyNotFoundError} when a scope to skip has no parent, or a dependency of the class cannot be found.
   */
  resolve(s: IContainer, { args = [], lazy }: ResolveOptions = {}): T {
    const scope = startScopeOf(s, this._skipScopes);
    return scope.resolve(this.target, {
      args: this._getArgsFn({ scope, args }),
      lazy: this._isLazy || lazy,
    });
  }

  args(...newArgs: unknown[]) {
    const parentFn = this._getArgsFn;
    return new ClassToken<T>(this.target, {
      getArgsFn: (options) => [...parentFn(options), ...newArgs],
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  argsFn(fn: (s: IContainer) => unknown[]) {
    const parentFn = this._getArgsFn;
    return new ClassToken<T>(this.target, {
      getArgsFn: (options) => [...parentFn(options), ...fn(options.scope)],
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  lazy() {
    return new ClassToken<T>(this.target, {
      getArgsFn: this._getArgsFn,
      isLazy: true,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  addTags(...tags: string[]): ClassToken<T> {
    return new ClassToken<T>(this.target, {
      getArgsFn: this._getArgsFn,
      isLazy: this._isLazy,
      tags: [...this.getTags(), ...tags],
      skipScopes: this._skipScopes,
    });
  }

  /** A new token that resolves from the parent of the scope it is given - see {@link InjectionToken.skipThisScope}. */
  skipThisScope(): ClassToken<T> {
    return new ClassToken<T>(this.target, {
      getArgsFn: this._getArgsFn,
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes + 1,
    });
  }

  toString(): string {
    return this.target.name;
  }
}
