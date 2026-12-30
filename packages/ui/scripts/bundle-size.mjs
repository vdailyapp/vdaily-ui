// Measures what an app ships when it imports from this package.
// Run `pnpm build` first, then `pnpm size` (or `pnpm size Form Input` for the biggest modules of some entries).
// `initial` is loaded with the import, `lazy` is only fetched when the component needs it.
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(process.env.DIST ?? `${root}/dist`);
const external = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react-dom/client',
];
const kb = (bytes) => Math.round(bytes / 1024);

// Dynamic imports are left out of the first build, so it holds what loads up front.
// The second build inlines them; the difference is what loads on demand.
const skipDynamicImports = {
  name: 'skip-dynamic-imports',
  setup: ({ onResolve }) =>
    onResolve({ filter: /.*/ }, ({ kind, path }) =>
      kind === 'dynamic-import' ? { path, external: true } : null,
    ),
};

const bundle = async (contents, plugins = []) => {
  const { outputFiles, metafile } = await build({
    stdin: { contents, resolveDir: root },
    bundle: true,
    minify: true,
    format: 'esm',
    outdir: '/out',
    absWorkingDir: root,
    nodePaths: [`${root}/node_modules`],
    external,
    metafile: true,
    write: false,
    logLevel: 'error',
    loader: { '.css': 'empty' },
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins,
  });
  return {
    code: outputFiles[0].contents,
    inputs: Object.values(metafile.outputs)[0].inputs,
  };
};

const measure = async (name, contents) => {
  const initial = await bundle(contents, [skipDynamicImports]);
  const all = await bundle(contents);

  const packages = {};
  Object.entries(initial.inputs).forEach(([input, { bytesInOutput }]) => {
    const pkg =
      input.match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1] ?? '(ui)';
    packages[pkg] = (packages[pkg] ?? 0) + bytesInOutput;
  });
  return {
    name,
    'initial KB': kb(initial.code.length),
    'initial gzip': kb(gzipSync(initial.code).length),
    'lazy KB': kb(all.code.length - initial.code.length),
    top: Object.entries(packages)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([pkg, bytes]) => `${pkg} ${kb(bytes)}`)
      .join(', '),
  };
};

const star = (path) =>
  `import * as all from ${JSON.stringify(path)}; globalThis.ui = all;`;
const pick = (name, path) =>
  `import { ${name} } from ${JSON.stringify(path)}; globalThis.ui = ${name};`;
const entry = `${dist}/index.mjs`;
const component = (name) => `${dist}/components/${name}/index.mjs`;

const only = process.argv.slice(2);
const names = readdirSync(`${dist}/components`).filter((name) =>
  existsSync(component(name)),
);
const cases = [
  ['* from root', star(entry)],
  ...['cn', 'Button', 'Input', 'Form', 'Icon', 'Shadcn'].map((name) => [
    `{ ${name} } from root`,
    pick(name, entry),
  ]),
  ...names.map((name) => [name, star(component(name))]),
].filter(([name]) => !only.length || only.some((item) => name.includes(item)));

// One at a time: esbuild already uses every core, and parallel builds run out of memory
const rows = [];
for (const [name, contents] of cases) rows.push(await measure(name, contents));
if (process.env.JSON_OUTPUT) console.log(JSON.stringify(rows));
else
  console.table(
    Object.fromEntries(rows.map(({ name, ...row }) => [name, row])),
  );
