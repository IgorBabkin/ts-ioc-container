import type { IContainer } from '../container/IContainer';
import { forwardArgs, InjectionToken, startScopeOf } from './InjectionToken';
import { InjectFn } from '../hooks/hook';
import { ArgsFn, ResolveOptions } from '../provider/IProvider';
import { MethodNotImplementedError } from '../errors/MethodNotImplementedError';
import { Serializable } from '../utils/basic';

/**
 * A token that resolves by calling an `InjectFn` with the resolution context.
 *
 * @example
 * const CurrentScope = new FunctionToken(({ scope }) => scope);
 */
export class FunctionToken<T = any> extends InjectionToken<T> implements Serializable {
  private readonly _getArgsFn: ArgsFn;
  private readonly _isLazy: boolean;
  private readonly _skipScopes: number;

  constructor(
    private readonly fn: InjectFn<T>,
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

  /**
   * @throws {DependencyNotFoundError} when a scope to skip has no parent.
   */
  resolve(s: IContainer, { args = [], lazy }: ResolveOptions = {}): T {
    const scope = startScopeOf(s, this._skipScopes);
    return this.fn({
      scope,
      args: this._getArgsFn({ scope, args }),
      lazy: this._isLazy || lazy,
    });
  }

  args(...newArgs: unknown[]): InjectionToken<T> {
    const parentFn = this._getArgsFn;
    return new FunctionToken<T>(this.fn, {
      getArgsFn: (options) => [...parentFn(options), ...newArgs],
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  argsFn(fn: (s: IContainer) => unknown[]): InjectionToken<T> {
    const parentFn = this._getArgsFn;
    return new FunctionToken<T>(this.fn, {
      getArgsFn: (options) => [...parentFn(options), ...fn(options.scope)],
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  lazy(): InjectionToken<T> {
    return new FunctionToken<T>(this.fn, {
      getArgsFn: this._getArgsFn,
      isLazy: true,
      tags: this.getTags(),
      skipScopes: this._skipScopes,
    });
  }

  addTags(...tags: string[]): FunctionToken<T> {
    return new FunctionToken<T>(this.fn, {
      getArgsFn: this._getArgsFn,
      isLazy: this._isLazy,
      tags: [...this.getTags(), ...tags],
      skipScopes: this._skipScopes,
    });
  }

  /** A new token that resolves from the parent of the scope it is given - see {@link InjectionToken.skipThisScope}. */
  skipThisScope(): FunctionToken<T> {
    return new FunctionToken<T>(this.fn, {
      getArgsFn: this._getArgsFn,
      isLazy: this._isLazy,
      tags: this.getTags(),
      skipScopes: this._skipScopes + 1,
    });
  }

  /**
   * @throws {MethodNotImplementedError} always — a function token has no underlying key.
   */
  toString(): string {
    throw new MethodNotImplementedError('FunctionToken.toString is not implemented');
  }
}
