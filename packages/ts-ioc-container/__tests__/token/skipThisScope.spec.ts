import {
  required,
  ClassToken,
  ConstantToken,
  Container,
  DependencyNotFoundError,
  FunctionToken,
  GroupInstanceToken,
  inject,
  register,
  Registration,
  scope,
  SingleAliasToken,
  SingleToken,
  toGroupAlias,
} from '../../lib';

interface IErrorHandler {
  handle(e: Error): string[];
}

const IErrorHandlerToken = new SingleToken<IErrorHandler>('IErrorHandler');

describe('token.skipThisScope()', () => {
  it('resolves from the parent scope, so a scope can wrap the parent implementation', () => {
    @register(IErrorHandlerToken, scope((s) => s.hasTag('application')))
    class AppErrorHandler implements IErrorHandler {
      handle(e: Error) {
        return [`app: ${e.message}`];
      }
    }

    @register(IErrorHandlerToken, scope((s) => s.hasTag('request')))
    class RequestErrorHandler implements IErrorHandler {
      constructor(@inject(required(IErrorHandlerToken.skipThisScope())) private parent: IErrorHandler) {}

      handle(e: Error) {
        return [`request: ${e.message}`, ...this.parent.handle(e)];
      }
    }

    const app = new Container({ tags: ['application'] })
      .addRegistration(Registration.fromClass(AppErrorHandler))
      .addRegistration(Registration.fromClass(RequestErrorHandler));
    const request = app.createScope({ tags: ['request'] });

    expect(IErrorHandlerToken.resolve(request).handle(new Error('boom'))).toEqual(['request: boom', 'app: boom']);
    expect(IErrorHandlerToken.skipThisScope().resolve(request)).toBeInstanceOf(AppErrorHandler);
  });

  it('keeps the original token unchanged', () => {
    const app = new Container().addRegistration(Registration.fromValue('app').bindToKey('key'));
    const child = app.createScope();
    child.addRegistration(Registration.fromValue('child').bindToKey('key'));
    const token = new SingleToken<string>('key');

    expect(token.skipThisScope().resolve(child)).toBe('app');
    expect(token.resolve(child)).toBe('child');
  });

  it('survives args, lazy and tags modifiers in any order', () => {
    const app = new Container().addRegistration(
      Registration.fromFn(({ args = [] }) => `app-${args.join('-')}`).bindToKey('key'),
    );
    const child = app.createScope();
    child.addRegistration(Registration.fromFn(() => 'child').bindToKey('key'));
    const token = new SingleToken<string>('key');

    expect(
      token
        .args('a')
        .skipThisScope()
        .argsFn(() => ['b'])
        .resolve(child),
    ).toBe('app-a-b');
    expect(token.skipThisScope().addTags('t').lazy().resolve(child).toString()).toBe('app-');
  });

  it('can be chained to skip several scopes', () => {
    const root = new Container().addRegistration(Registration.fromValue('root').bindToKey('key'));
    const middle = root.createScope();
    middle.addRegistration(Registration.fromValue('middle').bindToKey('key'));
    const leaf = middle.createScope();

    expect(new SingleToken<string>('key').skipThisScope().skipThisScope().resolve(leaf)).toBe('root');
  });

  it('throws DependencyNotFoundError when resolved from the root scope', () => {
    const root = new Container().addRegistration(Registration.fromValue('root').bindToKey('key'));

    expect(() => new SingleToken<string>('key').skipThisScope().resolve(root)).toThrow(DependencyNotFoundError);
  });

  it('works for alias tokens', () => {
    const app = new Container().addRegistration(Registration.fromValue('app').bindToKey('app').bindToAlias('plugin'));
    const child = app.createScope();
    child.addRegistration(Registration.fromValue('child').bindToKey('child').bindToAlias('plugin'));

    expect(toGroupAlias<string>('plugin').resolve(child)).toEqual(expect.arrayContaining(['app', 'child']));
    expect(toGroupAlias<string>('plugin').skipThisScope().resolve(child)).toEqual(['app']);
    expect(new SingleAliasToken<string>('plugin').skipThisScope().resolve(child)).toBe('app');
  });

  it('works for class and function tokens', () => {
    class Service {
      constructor(@inject(({ scope }) => scope) readonly scope: Container) {}
    }
    const app = new Container();
    const child = app.createScope();

    expect(new ClassToken(Service).skipThisScope().resolve(child).scope).toBe(app);
    expect(new FunctionToken(({ scope }) => scope).skipThisScope().resolve(child)).toBe(app);
  });

  it('reads instances of the parent scope for a group instance token', () => {
    const app = new Container().addRegistration(Registration.fromClass(class A {}).bindToKey('a'));
    const child = app.createScope();
    child.resolve('a');

    const token = new GroupInstanceToken(() => true);
    expect(token.cascade(false).resolve(child)).toHaveLength(1);
    expect(token.cascade(false).skipThisScope().resolve(child)).toHaveLength(0);
  });

  it('is a no-op for a constant token', () => {
    const token = new ConstantToken(42);
    expect(token.skipThisScope().resolve(new Container())).toBe(42);
  });
});
