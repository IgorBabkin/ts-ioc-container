import path from 'node:path';
import { required, inject, invoke, pipe, register } from 'ts-ioc-container';
import { z } from 'zod';
import { commandArgs, onDefault, parseOptions, validate } from '../../cli';
import { type CliIo, CliIoKey } from '../../domain/CliIo';
import { TicError, UsageError } from '../../exceptions/DomainException';
import { type ILogger, ILoggerKey } from '../../services/ConsoleLogger';
import { type IOutputService, IOutputServiceKey } from '../../services/OutputService';
import { STDIN } from './BuildConfig';
import { toPosix } from './domain/glob';
import { type IBundleService, IBundleServiceKey } from './services/BundleService';
import { type ITicConfigService, ITicConfigServiceKey } from './services/TicConfigService';

const MISSING_TSCONFIG = 'missing --tsconfig: name the tsconfig that supplies the paths aliases';

export const BUILD_OPTIONS = z
  .object({
    positionals: z.array(z.string().min(1)),
    tsconfig: z.string({ error: MISSING_TSCONFIG }).min(1, { error: MISSING_TSCONFIG }),
  })
  .transform(({ positionals, tsconfig }, ctx) => {
    if (positionals.length > 1 && positionals.includes(STDIN)) {
      ctx.addIssue({
        code: 'custom',
        path: ['config'],
        message: `${STDIN} reads one config from stdin and cannot be merged with config files`,
      });
      return z.NEVER;
    }
    // No <config>, or `-`: the config is read from stdin.
    return { configs: positionals.length > 0 ? positionals : [STDIN], tsconfig };
  });

export type BuildCliOptions = z.output<typeof BUILD_OPTIONS>;

const buildArgs = parseOptions({ tsconfig: { type: 'string' } }, { positionals: true });

/** `1 file`, `2 files`. */
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * `tic build --tsconfig <file> [<config>... | -]`: the bundle goes to stdout; several configs are merged left to right
 * into one, and without a config file the config comes from stdin.
 */
@register('build')
export class BundleController {
  constructor(
    @inject(required(CliIoKey)) private readonly io: CliIo,
    @inject(required(ITicConfigServiceKey)) private readonly configService: ITicConfigService,
    @inject(required(IBundleServiceKey)) private readonly bundleService: IBundleService,
    @inject(required(IOutputServiceKey)) private readonly output: IOutputService,
    @inject(required(ILoggerKey)) private readonly logger: ILogger,
  ) {}

  /**
   * Builds the bundle the config file `<config>` describes — several merged left to right
   * into one, or without one (or with `-`), the config piped into stdin — and prints it to
   * stdout. `--tsconfig`, relative to the working directory, supplies the `paths` aliases;
   * no tsconfig is assumed. Saving the bundle is the shell's job:
   * `tic build --tsconfig tsconfig.json app.bundle.json > src/di/app.bundle.ts`,
   * `tic build --tsconfig tsconfig.json common.bundle.yml prod.bundle.yml > src/di/prod.bundle.ts`,
   * `cat app.bundle.yml | tic build --tsconfig tsconfig.json > out.ts`.
   * Progress goes to stderr, so it never ends up in the bundle: `Bundling AppBundle...`, then
   * each class in it, one per line as its name and its file's path relative to the working
   * directory (`  Clock: src/infra/Clock.ts`), the warnings, and a summary
   * (`Bundled AppBundle: 3 dependencies from 2 files (1 warning)`). An error names the configs.
   *
   * @throws {UsageError} when an option is unknown, `--tsconfig` is missing, `-` is given with config files, or the config should come from stdin and nothing is piped in.
   * @throws {TicConfigError} when a config file is missing or unreadable, several are in different folders, `extends` is invalid or circular, the config is invalid, the tsconfig is missing or invalid, or no tsconfig paths alias covers a selected class's file.
   * @throws {NamespaceNotFoundError} when a path is neither a folder nor a tsconfig paths alias of one.
   */
  @onDefault(invoke)
  bundle(@inject(pipe(commandArgs, buildArgs, validate(BUILD_OPTIONS))) { configs, tsconfig }: BuildCliOptions): void {
    const stdin = configs[0] === STDIN;
    const label = stdin ? '<stdin>' : configs.join(' + ');
    try {
      const config = stdin
        ? this.configService.parse(this.stdin(), this.io.cwd)
        : this.configService.load(configs.map((file) => path.resolve(this.io.cwd, file)));
      this.logger.info(`Bundling ${config.bundleClassName}...`);
      const { bundle, content, classes, files, warnings } = this.bundleService.bundle(
        config,
        path.resolve(this.io.cwd, tsconfig),
      );
      for (const { file, className } of classes) {
        this.logger.info(`  ${className}: ${toPosix(path.relative(this.io.cwd, file))}`);
      }
      for (const warning of warnings) this.logger.warn(`${label}: ${warning}`);
      // The bundle ends with a newline; the output service adds its own.
      this.output.write(content.replace(/\n$/, ''));
      const summary = [count(classes.length, 'dependency', 'dependencies'), `from ${count(files.length, 'file')}`];
      if (warnings.length > 0) summary.push(`(${count(warnings.length, 'warning')})`);
      this.logger.info(`Bundled ${bundle}: ${summary.join(' ')}`);
    } catch (e) {
      if (e instanceof TicError && !(e instanceof UsageError)) e.message = `${label}: ${e.message}`;
      throw e;
    }
  }

  /**
   * @throws {UsageError} when nothing is piped into stdin.
   */
  private stdin(): string {
    const text = this.io.stdin?.();
    if (text === undefined) {
      throw new UsageError('missing <config>: name a config file, or pipe one in (cat app.bundle.json | tic build)');
    }
    return text;
  }
}
