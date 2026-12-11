import { type DependencyKey, type IContainer } from '../container/IContainer';
import { forwardArgs, InjectionToken, startScopeOf } from './InjectionToken';
import { type BindToken } from './BindToken';
import { type IRegistration } from '../registration/IRegistration';
import { type ArgsFn, type ResolveOptions } from '../provider/IProvider';
import { type Serializable } from '../utils/basic';
import { type MultiVariantFeatureToken } from './MultiVariantFeatureToken';
import { DependencyNotFoundError } from '../errors/DependencyNotFoundError';

// Blocks inference from `name` so it must be one of the feature's variants (TS < 5.4 has no NoInfer).
type NoInferVariant<V> = [V][V extends unknown ? 0 : never];

/** Internal state of a {@link BindableToken}, propagated by its modifiers. Never pass it from outside. */
export type BindableTokenOptions = {
  getArgsFn?: ArgsFn;
  isLazy?: boolean;
  tags?: string[];
  memberships?: DependencyKey[];
  /** How many scopes `resolve` climbs before it starts - one per `skipThisScope()`. */
  skipScopes?: number;
  /** Whether `resolve` returns `null` instead of throwing `DependencyNotFoundError` - set by `allowNull()`. */
  allowNull?: boolean;
};

/**
 * Base of every token a registration can be bound to (`SingleToken`,
 * `SingleAliasToken`, `GroupAliasToken`): a key, the args / lazy / tags state
 * every modifier copies, and the feature memberships the token declares.
 *
 * `T` is the type bound to the token, `R` the type resolving it returns (an
 * alias group resolves `T[]`). A subclass says only how it binds (`bindKey`)
 * and how it resolves.
 */
export abstract class BindableToken<T = any, R = T> extends InjectionToken<R> implements BindToken<T>, Serializable {
  private readonly getArgsFn: ArgsFn;
  private readonly isLazyByDefault: boolean;
  private readonly memberships: DependencyKey[];
  private readonly skipScopes: number;
  private readonly isNullable: boolean;

  constructor(
    readonly token: DependencyKey,
    {
      getArgsFn = forwardArgs,
      isLazy = false,
      tags = [],
      memberships = [],
      skipScopes = 0,
      allowNull = false,
    }: BindableTokenOptions = {},
  ) {
    super(tags);
    this.getArgsFn = getArgsFn;
    this.isLazyByDefault = isLazy;
    this.memberships = memberships;
    this.skipScopes = skipScopes;
    this.isNullable = allowNull;
  }

  /** Binds `r` under this token, and into every feature this token declared itself a variant or fallback of. */
  bindTo(r: IRegistration<T>): void {
    this.bindKey(r);
    for (const alias of this.memberships) {
      r.bindToAlias(alias);
    }
  }

  /**
   * Declares the dependency bound to this token the implementation of `feature`
   * while the flag serves the variant `name`.
   *
   * @example
   * const BlueButtonToken = new SingleToken<IButton>('BlueButton').variantOf(CheckoutButtonToken, 'blue');
   *
   * @register(BlueButtonToken)
   * class BlueButton implements IButton {}
   */
  variantOf<V extends string>(feature: MultiVariantFeatureToken<T, V>, name: NoInferVariant<V>): this {
    return this.copy({ memberships: [...this.memberships, feature.variantAlias(name)] });
  }

  /**
   * Declares the dependency bound to this token the primary variant of
   * `feature`: used while the flag is on and no named variant implementation
   * matches. The enabled implementation of a `ToggleFeatureToken`.
   *
   * @example
   * const StripeGatewayToken = new SingleToken<IPaymentGateway>('StripeGateway').primaryVariantOf(PaymentGatewayToken);
   *
   * @register(StripeGatewayToken)
   * class StripeGateway implements IPaymentGateway {}
   */
  primaryVariantOf(feature: MultiVariantFeatureToken<T, string>): this {
    return this.copy({ memberships: [...this.memberships, feature.primaryAlias()] });
  }

  /**
   * Declares the dependency bound to this token the fallback of `feature`: used
   * whenever no variant implementation applies - the flag is off, serves
   * nothing implemented, or its client throws.
   *
   * @example
   * const LegacyGatewayToken = new SingleToken<IPaymentGateway>('LegacyGateway').fallbackOf(PaymentGatewayToken);
   *
   * @register(LegacyGatewayToken)
   * class LegacyGateway implements IPaymentGateway {}
   */
  fallbackOf(feature: MultiVariantFeatureToken<T, string>): this {
    return this.copy({ memberships: [...this.memberships, feature.fallbackAlias()] });
  }

  args(...newArgs: unknown[]): this {
    const parentFn = this.getArgsFn;
    return this.copy({ getArgsFn: (options) => [...parentFn(options), ...newArgs] });
  }

  argsFn(fn: (s: IContainer) => unknown[]): this {
    const parentFn = this.getArgsFn;
    return this.copy({ getArgsFn: (options) => [...parentFn(options), ...fn(options.scope)] });
  }

  lazy(): this {
    return this.copy({ isLazy: true });
  }

  skipThisScope(): this {
    return this.copy({ skipScopes: this.skipScopes + 1 });
  }

  /**
   * A new token that resolves `null` instead of throwing `DependencyNotFoundError`
   * when the dependency is not found - not registered, not visible from the
   * scope, or (after `skipThisScope()`) there is no parent scope. Any other
   * error still throws. Together with `skipThisScope()` it links each scope's
   * implementation to its parent's, ending in `null` at the root.
   *
   * A `DependencyNotFoundError` raised while building a dependency that was
   * found (its own dependency is missing) also resolves `null`. A lazy token
   * resolves a proxy, so nothing is found or missing until it is used.
   *
   * @example
   * @register(IErrorHandlerToken)
   * class ErrorHandler implements IErrorHandler {
   *   constructor(@inject(by(IErrorHandlerToken.skipThisScope().allowNull())) private parent: IErrorHandler | null) {}
   * }
   */
  allowNull(): InjectionToken<R | null> {
    return this.copy({ allowNull: true });
  }

  addTags(...tags: string[]): this {
    return this.copy({ tags: [...this.getTags(), ...tags] });
  }

  toString(): string {
    return this.token.toString();
  }

  /** Binds `r` under this token's own key or alias. */
  protected abstract bindKey(r: IRegistration<T>): void;

  /**
   * The scope a subclass resolves from: `s`, or its ancestor after `skipThisScope()`.
   *
   * @throws {DependencyNotFoundError} when a scope to skip has no parent.
   */
  protected startScope(s: IContainer): IContainer {
    return startScopeOf(s, this.skipScopes);
  }

  /**
   * Runs a subclass's resolution, turning `DependencyNotFoundError` into `null`
   * after `allowNull()`.
   *
   * @throws {DependencyNotFoundError} when `resolve` throws it and the token does not allow null.
   */
  protected orNull<V>(resolve: () => V): V {
    if (!this.isNullable) {
      return resolve();
    }
    try {
      return resolve();
    } catch (e) {
      if (e instanceof DependencyNotFoundError) {
        return null as V;
      }
      throw e;
    }
  }

  /** The options a subclass resolves with: runtime args first, then this token's args; lazy if either asks. */
  protected toResolveOptions(s: IContainer, { args = [], lazy }: ResolveOptions = {}): ResolveOptions {
    // `lazy` stays undefined unless someone asked, so a provider's own `lazy()` pipe still applies.
    return { args: this.getArgsFn({ scope: s, args }), lazy: this.isLazyByDefault || lazy };
  }

  private copy(overrides: BindableTokenOptions): this {
    const Self = this.constructor as new (token: DependencyKey, options: BindableTokenOptions) => this;
    return new Self(this.token, {
      getArgsFn: this.getArgsFn,
      isLazy: this.isLazyByDefault,
      tags: this.getTags(),
      memberships: this.memberships,
      skipScopes: this.skipScopes,
      allowNull: this.isNullable,
      ...overrides,
    });
  }
}
