import { type DependencyKey } from '../container/IContainer';
import { type constructor } from '../utils/basic';
import { DependencyNotFoundError } from '../errors/DependencyNotFoundError';
import { type InjectionToken } from './InjectionToken';
import { FunctionToken } from './FunctionToken';
import { toToken } from './toToken';

/**
 * Wraps `target` - a token, a `DependencyKey` or a class - in a token that
 * resolves `null` instead of throwing `DependencyNotFoundError` when the
 * dependency is not found: not registered, not visible from the scope, or
 * (after `skipThisScope()`) there is no parent scope. Any other error still
 * throws. Runtime args are forwarded to `target` as `by(...)` forwards them.
 *
 * A `DependencyNotFoundError` raised while building a dependency that was found
 * (its own dependency is missing) also resolves `null`. A lazy target resolves
 * a proxy, so nothing is found or missing until it is used.
 *
 * @example
 * @register(IErrorHandlerToken)
 * class ErrorHandler implements IErrorHandler {
 *   // each scope's handler links to its parent's, ending in null at the root
 *   constructor(@inject(by(optional(IErrorHandlerToken.skipThisScope()))) private parent: IErrorHandler | null) {}
 * }
 *
 * @throws {UnsupportedTokenTypeError} when `target` is not a token, a `DependencyKey` or a class.
 */
export const optional = <T>(target: InjectionToken<T> | DependencyKey | constructor<T>): InjectionToken<T | null> => {
  const token = toToken(target);
  return new FunctionToken<T | null>(({ scope, ...options }) => {
    try {
      return token.resolve(scope, options);
    } catch (e) {
      if (e instanceof DependencyNotFoundError) {
        return null;
      }
      throw e;
    }
  });
};
