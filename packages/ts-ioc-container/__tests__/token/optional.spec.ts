import {
  by,
  Container,
  inject,
  optional,
  register,
  Registration,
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
  constructor(@inject(by(optional(IErrorHandlerToken.skipThisScope()))) private parent: IErrorHandler | null) {}

  handle(e: Error): string[] {
    return ['handled', ...(this.parent?.handle(e) ?? [])];
  }
}

describe('optional(...)', () => {
  it('builds a linked list of handlers along the scope chain, ending in null at the root', () => {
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

  it('resolves null when the key is not registered', () => {
    const token = new SingleToken<string>('missing');

    expect(optional(token).resolve(new Container())).toBeNull();
    expect(optional<string>('missing').resolve(new Container())).toBeNull();
  });

  it('keeps the original token throwing', () => {
    const token = new SingleToken<string>('missing');
    optional(token);

    expect(() => token.resolve(new Container())).toThrow();
  });

  it('resolves the dependency when it is found, forwarding args', () => {
    const EchoToken = new SingleToken<string>('Echo');
    const container = new Container().addRegistration(
      Registration.fromFn(({ args = [] }) => args.join('-')).bindTo(EchoToken),
    );

    expect(optional(EchoToken.args('b')).resolve(container, { args: ['a'] })).toBe('a-b');
  });

  it('resolves null when the registration does not apply to the scope', () => {
    const RequestOnlyToken = new SingleToken<string>('RequestOnly');
    const app = new Container({ tags: ['application'] }).addRegistration(
      Registration.fromValue('request')
        .bindTo(RequestOnlyToken)
        .when((s) => s.hasTag('request')),
    );

    expect(optional(RequestOnlyToken).resolve(app)).toBeNull();
  });

  it('rethrows any error other than DependencyNotFoundError', () => {
    const FailingToken = new SingleToken<string>('Failing');
    const container = new Container().addRegistration(
      Registration.fromFn((): string => {
        throw new TypeError('broken');
      }).bindTo(FailingToken),
    );

    expect(() => optional(FailingToken).resolve(container)).toThrow(TypeError);
  });

  it('works for alias tokens', () => {
    expect(optional(new SingleAliasToken<string>('plugin')).resolve(new Container())).toBeNull();
    expect(optional(toGroupAlias<string>('plugin')).resolve(new Container())).toEqual([]);
  });
});

describe('optional(...) with by(...)', () => {
  it('injects null for a missing class dependency and the instance when present', () => {
    class Logger {}
    class App {
      constructor(@inject(by(optional(Logger))) readonly logger: Logger | null) {}
    }
    class StrictApp {
      constructor(@inject(by(optional(new SingleToken<Logger>('ILogger')))) readonly logger: Logger | null) {}
    }
    const container = new Container();

    expect(container.resolve(App).logger).toBeInstanceOf(Logger);
    expect(container.resolve(StrictApp).logger).toBeNull();
  });
});
