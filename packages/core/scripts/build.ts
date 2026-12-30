import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dir, '..');
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

async function build() {
  console.log('🚀 Starting @vdailyapp/core build pipeline with Bun...');

  // Clean dist
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });

  // Bundle ESM using Bun.build
  console.log('📦 Bundling ESM distributions...');
  const result = await Bun.build({
    entrypoints: [
      path.join(srcDir, 'index.ts'),
      path.join(srcDir, 'theme.ts'),
    ],
    outdir: distDir,
    root: srcDir,
    target: 'browser',
    format: 'esm',
    splitting: true,
    external: ['react', 'react-dom', '@vdailyapp/icons'],
  });

  if (!result.success) {
    console.error('❌ Bun build failed:');
    for (const msg of result.logs) {
      console.error(msg);
    }
    process.exit(1);
  }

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

  console.log('✅ @vdailyapp/core build completed successfully!');
}

build().catch((err) => {
  console.error('❌ Build error:', err);
  process.exit(1);
});
