import { by, Container, inject, register, Registration, SingleAliasToken, SingleToken, toGroupAlias } from '../../lib';

interface IErrorHandler {
  handle(e: Error): string[];
}

const IErrorHandlerToken = new SingleToken<IErrorHandler>('IErrorHandler');

@register(IErrorHandlerToken)
class ErrorHandler implements IErrorHandler {
  constructor(@inject(by(IErrorHandlerToken.skipThisScope().allowNull())) private parent: IErrorHandler | null) {}

  handle(e: Error): string[] {
    return ['handled', ...(this.parent?.handle(e) ?? [])];
  }
}

describe('token.allowNull()', () => {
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

    expect(token.allowNull().resolve(new Container())).toBeNull();
  });

  it('keeps the original token throwing', () => {
    const token = new SingleToken<string>('missing');
    token.allowNull();

    expect(() => token.resolve(new Container())).toThrow();
  });

  it('resolves the dependency when it is found, forwarding args', () => {
    const EchoToken = new SingleToken<string>('Echo');
    const container = new Container().addRegistration(
      Registration.fromFn(({ args = [] }) => args.join('-')).bindTo(EchoToken),
    );

    expect(
      EchoToken.args('b')
        .allowNull()
        .resolve(container, { args: ['a'] }),
    ).toBe('a-b');
  });

  it('resolves null when the registration does not apply to the scope', () => {
    const RequestOnlyToken = new SingleToken<string>('RequestOnly');
    const app = new Container({ tags: ['application'] }).addRegistration(
      Registration.fromValue('request')
        .bindTo(RequestOnlyToken)
        .when((s) => s.hasTag('request')),
    );

    expect(RequestOnlyToken.allowNull().resolve(app)).toBeNull();
  });

  it('rethrows any error other than DependencyNotFoundError', () => {
    const FailingToken = new SingleToken<string>('Failing');
    const container = new Container().addRegistration(
      Registration.fromFn((): string => {
        throw new TypeError('broken');
      }).bindTo(FailingToken),
    );

    expect(() => FailingToken.allowNull().resolve(container)).toThrow(TypeError);
  });

  it('works for alias tokens', () => {
    expect(new SingleAliasToken<string>('plugin').allowNull().resolve(new Container())).toBeNull();
    expect(toGroupAlias<string>('plugin').allowNull().resolve(new Container())).toEqual([]);
  });
});
