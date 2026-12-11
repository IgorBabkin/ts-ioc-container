import { InjectionToken, startScopeOf } from './InjectionToken';
import type { IContainer } from '../container/IContainer';
import { MethodNotImplementedError } from '../errors/MethodNotImplementedError';

import { Instance, Serializable } from '../utils/basic';

/** Selects instances for a {@link GroupInstanceToken}. */
export type InstancePredicate = (dep: unknown) => boolean;

/**
 * Resolves the instances already created in a scope (and, by default, its
 * child scopes) that match a predicate. Created by `select.instances(...)`.
 */
export class GroupInstanceToken extends InjectionToken<Instance[]> implements Serializable {
  private isCascade: boolean;
  private readonly skipScopes: number;

  constructor(
    private predicate: InstancePredicate,
    { tags = [], isCascade = true, skipScopes = 0 }: { tags?: string[]; isCascade?: boolean; skipScopes?: number } = {},
  ) {
    super(tags);
    this.isCascade = isCascade;
    this.skipScopes = skipScopes;
  }

  select<R>(fn: (target: Instance) => R) {
    return (s: IContainer) => this.resolve(s).map(fn);
  }

  /**
   * @throws {MethodNotImplementedError} always — a group instance token cannot receive static args.
   */
  args(...deps: unknown[]): this {
    throw new MethodNotImplementedError('GroupInstanceToken.args is not implemented');
  }

  /**
   * @throws {MethodNotImplementedError} always — a group instance token cannot receive resolved args.
   */
  argsFn(getArgsFn: (s: IContainer) => unknown[]): InjectionToken<Instance[]> {
    throw new MethodNotImplementedError('GroupInstanceToken.argsFn is not implemented');
  }

  /**
   * @throws {MethodNotImplementedError} always — a group instance token cannot be made lazy.
   */
  lazy(): InjectionToken<Instance[]> {
    throw new MethodNotImplementedError('GroupInstanceToken.lazy is not implemented');
  }

  /** Whether instances of child scopes are included (default `true`). */
  cascade(isTrue: boolean): this {
    this.isCascade = isTrue;
    return this;
  }

  /**
   * @throws {DependencyNotFoundError} when a scope to skip has no parent.
   */
  resolve(c: IContainer): Instance[] {
    return startScopeOf(c, this.skipScopes).getInstances(this.isCascade).filter(this.predicate);
  }

  /** A new token that reads the instances of the parent scope - see {@link InjectionToken.skipThisScope}. */
  skipThisScope(): GroupInstanceToken {
    return new GroupInstanceToken(this.predicate, {
      tags: this.getTags(),
      isCascade: this.isCascade,
      skipScopes: this.skipScopes + 1,
    });
  }

  addTags(...tags: string[]): GroupInstanceToken {
    return new GroupInstanceToken(this.predicate, {
      tags: [...this.getTags(), ...tags],
      isCascade: this.isCascade,
      skipScopes: this.skipScopes,
    });
  }

  /**
   * @throws {MethodNotImplementedError} always — a group instance token has no underlying key.
   */
  toString(): string {
    throw new MethodNotImplementedError('GroupInstanceToken.toString is not implemented');
  }
}
