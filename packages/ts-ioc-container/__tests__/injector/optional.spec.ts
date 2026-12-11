import {
  Container,
  inject,
  optional,
  register,
  Registration,
  required,
  SingleAliasToken,
  SingleToken,
  toGroupAlias,
} from '../../lib';

interface IErrorHandler {
  handle(e: Error): string[];
}

const IErrorHandlerToken = new SingleToken<IErrorHandler>('IErrorHandler');

@register(IErrorHandlerToken)
class ErrorHandler implements IErrorHandler {
  constructor(@inject(optional(IErrorHandlerToken.skipThisScope())) private parent?: IErrorHandler) {}

  handle(e: Error): string[] {
    return ['handled', ...(this.parent?.handle(e) ?? [])];
  }
}

describe('optional(...)', () => {
  it('builds a linked list of handlers along the scope chain, ending in undefined at the root', () => {
    const app = new Container({ tags: ['application'] }).addRegistration(Registration.fromClass(ErrorHandler));
    const request = app.createScope({ tags: ['request'] });
    const transaction = request.createScope({ tags: ['transaction'] });

    expect(IErrorHandlerToken.resolve(app).handle(new Error('boom'))).toEqual(['handled']);
    expect(IErrorHandlerToken.resolve(transaction).handle(new Error('boom'))).toEqual([
      'handled',
      'handled',
      'handled',
    ]);
  });

  it('injects undefined when the key is not registered', () => {
    const token = new SingleToken<string>('missing');
    const scope = new Container();

    expect(optional(token)({ scope })).toBeUndefined();
    expect(optional<string>('missing')({ scope })).toBeUndefined();
  });

  it('leaves required(...) of the same token throwing', () => {
    const token = new SingleToken<string>('missing');
    const scope = new Container();
    optional(token)({ scope });

    expect(() => required(token)({ scope })).toThrow();
  });

  it('injects the dependency when it is found, forwarding args', () => {
    const EchoToken = new SingleToken<string>('Echo');
    const scope = new Container().addRegistration(
      Registration.fromFn(({ args = [] }) => args.join('-')).bindTo(EchoToken),
    );

    expect(optional(EchoToken.args('b'))({ scope, args: ['a'] })).toBe('a-b');
  });

  it('injects undefined when the registration does not apply to the scope', () => {
    const RequestOnlyToken = new SingleToken<string>('RequestOnly');
    const scope = new Container({ tags: ['application'] }).addRegistration(
      Registration.fromValue('request')
        .bindTo(RequestOnlyToken)
        .when((s) => s.hasTag('request')),
    );

    expect(optional(RequestOnlyToken)({ scope })).toBeUndefined();
  });

  it('rethrows any error other than DependencyNotFoundError', () => {
    const FailingToken = new SingleToken<string>('Failing');
    const scope = new Container().addRegistration(
      Registration.fromFn((): string => {
        throw new TypeError('broken');
      }).bindTo(FailingToken),
    );

    expect(() => optional(FailingToken)({ scope })).toThrow(TypeError);
  });

  it('works for alias tokens', () => {
    const scope = new Container();

    expect(optional(new SingleAliasToken<string>('plugin'))({ scope })).toBeUndefined();
    expect(optional(toGroupAlias<string>('plugin'))({ scope })).toEqual([]);
  });

  it('injects undefined for a missing class dependency and the instance when present', () => {
    class Logger {}
    class App {
      constructor(@inject(optional(Logger)) readonly logger?: Logger) {}
    }
    class StrictApp {
      constructor(@inject(optional(new SingleToken<Logger>('ILogger'))) readonly logger?: Logger) {}
    }
    const container = new Container();

    expect(container.resolve(App).logger).toBeInstanceOf(Logger);
    expect(container.resolve(StrictApp).logger).toBeUndefined();
  });
});
