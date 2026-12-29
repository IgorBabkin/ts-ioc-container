import { OpenAPIV3 } from 'openapi-types';
import ts from 'typescript';
import { renderClient, renderComponents } from '../lib';

const ref = { $ref: '#/components/schemas/E' };
const array = (items: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject): OpenAPIV3.SchemaObject => ({
  type: 'array',
  items,
});

describe.each([
  ['client', renderClient],
  ['server', renderComponents],
] as const)('%s schema types', (_, render) => {
  function propertyTypes(properties: NonNullable<OpenAPIV3.SchemaObject['properties']>) {
    const source = render({
      openapi: '3.0.0',
      info: { title: 'schema types', version: '1' },
      paths: {},
      components: {
        schemas: {
          E: { type: 'string' },
          M: { type: 'object', properties, required: Object.keys(properties) },
        },
      },
    });

    // A newline before [] parses as a separate index signature, not as part of the property.
    const file = ts.createSourceFile('generated.ts', source, ts.ScriptTarget.Latest, true);
    const model = file.statements.filter(ts.isTypeAliasDeclaration).find((node) => node.name.text === 'M');
    if (!model || !ts.isTypeLiteralNode(model.type)) throw new Error('Expected a generated object type M');
    const types: Record<string, string> = {};
    for (const member of model.type.members) {
      if (!ts.isPropertySignature(member) || !member.type) throw new Error(`Unexpected member: ${member.getText()}`);
      types[member.name.getText()] = member.type.getText();
    }
    return types;
  }

  it('keeps each array suffix attached to its element type', () => {
    expect(
      propertyTypes({
        ints: array({ type: 'integer' }),
        numbers: array({ type: 'number' }),
        flags: array({ type: 'boolean' }),
        strings: array({ type: 'string' }),
        dates: array({ type: 'string', format: 'date-time' }),
        refs: array(ref),
        matrix: array(array({ type: 'integer' })),
      }),
    ).toEqual({
      ints: 'number[]',
      numbers: 'number[]',
      flags: 'boolean[]',
      strings: 'string[]',
      dates: 'Date[]',
      refs: 'E[]',
      matrix: 'number[][]',
    });
  });

  it('unwraps only a single reference in allOf', () => {
    const types = propertyTypes({
      wrapped: { allOf: [ref], description: 'An E' },
      combined: { allOf: [ref, { type: 'number' }] },
      extended: { type: 'object', allOf: [ref], properties: { id: { type: 'number' } } },
    });
    expect(types.wrapped).toBe('E');
    expect(types.combined).not.toBe('E');
    expect(types.extended).toContain('id?: number');
  });

  it('distinguishes nullable arrays from arrays of nullable values', () => {
    expect(
      propertyTypes({
        maybeArray: { ...array({ type: 'string' }), nullable: true },
        maybeItems: array({ type: 'string', nullable: true }),
        maybeRef: { allOf: [ref], nullable: true },
      }),
    ).toEqual({ maybeArray: 'string[] | null', maybeItems: '(string | null)[]', maybeRef: 'E | null' });
  });

  it('quotes enum values as TypeScript literals and groups unions inside arrays', () => {
    const types = propertyTypes({
      escaped: { type: 'string', enum: ['a"b', 'a\\b', 'x\ny', '<a&b>'] },
      items: array({ type: 'string', enum: ['x', 'y'] }),
      nullableItems: array({ type: 'string', enum: ['x', 'y', null], nullable: true }),
    });
    expect(types.escaped).toBe(String.raw`"a\"b" | "a\\b" | "x\ny" | "<a&b>"`);
    expect(types.items).toBe('("x" | "y")[]');
    expect(types.nullableItems).toBe('("x" | "y" | null)[]');
  });
});
