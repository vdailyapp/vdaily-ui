import fs from 'node:fs';
import path from 'node:path';
import { optimize } from 'svgo';
import { runLint } from './lint.js';
import type { IconNode, IconNodeChild } from '../src/types.js';

const rootDir = path.resolve(import.meta.dir, '..');
const svgDir = path.join(rootDir, 'svg');
const metaPath = path.join(rootDir, 'meta.json');
const srcDir = path.join(rootDir, 'src');
const generatedDir = path.join(srcDir, 'generated');
const nodesDir = path.join(generatedDir, 'nodes');
const webDir = path.join(generatedDir, 'web');
const nativeDir = path.join(generatedDir, 'native');
const distDir = path.join(rootDir, 'dist');

function toPascalCase(str: string): string {
  return str
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function parseSvgToNodes(svgXml: string): IconNode {
  const nodes: IconNode = [];
  const tagRegex = /<([a-zA-Z0-9]+)\b([^>]*)\/?>/g;
  let match;

  while ((match = tagRegex.exec(svgXml)) !== null) {
    const tag = match[1].toLowerCase();
    if (tag === 'svg') continue;

    const rawAttrs = match[2];
    const attrs: Record<string, string | number> = {};

    const attrRegex = /([a-zA-Z0-9\-:]+)="([^"]*)"/g;
    let attrMatch;
    while ((attrMatch = attrRegex.exec(rawAttrs)) !== null) {
      const key = attrMatch[1];
      const val = attrMatch[2];

      // Convert kebab-case SVG attributes like stroke-dasharray to camelCase strokeDasharray
      const camelKey = key.includes('-')
        ? key.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
        : key;

      // Convert numeric attributes if purely number
      if (/^-?\d+(\.\d+)?$/.test(val)) {
        attrs[camelKey] = parseFloat(val);
      } else {
        attrs[camelKey] = val;
      }
    }

    if (
      [
        'path',
        'circle',
        'rect',
        'line',
        'polyline',
        'polygon',
        'ellipse',
      ].includes(tag)
    ) {
      nodes.push([tag as IconNodeChild[0], attrs]);
    }
  }

  return nodes;
}

async function build() {
  console.log('🚀 Starting @vdailyapp/icons build pipeline...');

  // Step 1: Lint
  const lintOk = runLint(rootDir);
  if (!lintOk) {
    console.error('❌ Build stopped due to lint errors.');
    process.exit(1);
  }

  // Ensure directories
  fs.mkdirSync(nodesDir, { recursive: true });
  fs.mkdirSync(webDir, { recursive: true });
  fs.mkdirSync(nativeDir, { recursive: true });
  fs.mkdirSync(path.join(distDir, 'svg'), { recursive: true });

  const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg'));
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

  const exportWebList: string[] = [];
  const exportNativeList: string[] = [];
  const symbols: string[] = [];

  for (const file of svgFiles) {
    const iconName = path.basename(file, '.svg');
    const pascalName = `${toPascalCase(iconName)}Icon`;
    const rawSvg = fs.readFileSync(path.join(svgDir, file), 'utf-8');

    // Step 2: Optimize with SVGO
    const optimized = optimize(rawSvg, {
      multipass: true,
      plugins: [
        {
          name: 'preset-default',
          params: {
            overrides: {
              removeViewBox: false,
              cleanupIds: true,
              removeUselessStrokeAndFill: false,
            },
          },
        },
        'removeDimensions',
      ],
      floatPrecision: 2,
    });

    const optSvg = optimized.data;
    fs.writeFileSync(path.join(distDir, 'svg', file), optSvg, 'utf-8');

    // Build symbol for sprite.svg
    const innerContent = optSvg
      .replace(/<svg[^>]*>/, '')
      .replace(/<\/svg>/, '')
      .trim();
    symbols.push(
      `  <symbol id="${iconName}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n    ${innerContent}\n  </symbol>`
    );

    // Step 3: Parse SVG to IconNode
    const iconNode = parseSvgToNodes(optSvg);
    const nodeFileContent = `import type { IconNode } from '../../types.js';\n\nexport const ${toPascalCase(iconName)}Node: IconNode = ${JSON.stringify(
      iconNode,
      null,
      2
    )};\n`;
    fs.writeFileSync(
      path.join(nodesDir, `${iconName}.ts`),
      nodeFileContent,
      'utf-8'
    );

    // Step 4: Generate Web & Native Components
    const webComponentContent = `import { createWebIcon } from '../../web/create-icon.js';\nimport { ${toPascalCase(
      iconName
    )}Node } from '../nodes/${iconName}.js';\n\nexport const ${pascalName} = createWebIcon('${toPascalCase(
      iconName
    )}', ${toPascalCase(iconName)}Node);\n`;
    fs.writeFileSync(
      path.join(webDir, `${pascalName}.ts`),
      webComponentContent,
      'utf-8'
    );
    exportWebList.push(
      `export { ${pascalName} } from './${pascalName}.js';`
    );

    const nativeComponentContent = `import { createNativeIcon } from '../../native/create-icon.js';\nimport { ${toPascalCase(
      iconName
    )}Node } from '../nodes/${iconName}.js';\n\nexport const ${pascalName} = createNativeIcon('${toPascalCase(
      iconName
    )}', ${toPascalCase(iconName)}Node);\n`;
    fs.writeFileSync(
      path.join(nativeDir, `${pascalName}.ts`),
      nativeComponentContent,
      'utf-8'
    );
    exportNativeList.push(
      `export { ${pascalName} } from './${pascalName}.js';`
    );
  }

  // Generate web/index.ts and native/index.ts
  fs.writeFileSync(
    path.join(webDir, 'index.ts'),
    `${exportWebList.join('\n')}\nexport * from '../../types.js';\n`,
    'utf-8'
  );
  fs.writeFileSync(
    path.join(nativeDir, 'index.ts'),
    `${exportNativeList.join('\n')}\nexport * from '../../types.js';\n`,
    'utf-8'
  );

  // Generate main src/index.ts
  fs.writeFileSync(
    path.join(srcDir, 'index.ts'),
    `export * from './generated/web/index.js';\n`,
    'utf-8'
  );

  // Step 6: Generate sprite.svg & copy meta.json
  const spriteSvg = `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join(
    '\n'
  )}\n</svg>\n`;
  fs.writeFileSync(path.join(distDir, 'sprite.svg'), spriteSvg, 'utf-8');
  fs.writeFileSync(
    path.join(distDir, 'meta.json'),
    JSON.stringify(meta, null, 2),
    'utf-8'
  );

  // Step 5: Bundle ESM using Bun.build
  console.log('📦 Bundling ESM distribution...');
  await Bun.build({
    entrypoints: [
      path.join(srcDir, 'index.ts'),
      path.join(webDir, 'index.ts'),
      path.join(nativeDir, 'index.ts'),
    ],
    outdir: distDir,
    root: srcDir,
    target: 'browser',
    format: 'esm',
    splitting: true,
    external: ['react', 'react-dom', 'react-native', 'react-native-svg'],
  });

  // Generate .d.ts using tsc
  console.log('📝 Generating TypeScript declarations...');
  const tscProc = Bun.spawnSync([
    'bunx',
    'tsc',
    '--emitDeclarationOnly',
    '--declaration',
    '--project',
    path.join(rootDir, 'tsconfig.json'),
  ]);

  if (tscProc.exitCode !== 0) {
    console.error('❌ Declaration generation failed:', tscProc.stderr.toString());
    process.exit(1);
  }

  console.log(`✅ Build completed! Built ${svgFiles.length} icons into dist/.`);
}

build().catch((err) => {
  console.error('❌ Build error:', err);
  process.exit(1);
});
