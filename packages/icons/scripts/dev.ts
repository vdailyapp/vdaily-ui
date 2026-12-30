import { watch } from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dir, '..');
const svgDir = path.join(rootDir, 'svg');

console.log('👀 Watching svg/ directory for changes...');

let timer: NodeJS.Timeout | null = null;
watch(svgDir, (eventType, filename) => {
  if (filename && filename.endsWith('.svg')) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(async () => {
      console.log(`\n🔄 File changed (${filename}), rebuilding...`);
      const proc = Bun.spawn(['bun', 'run', 'build'], {
        cwd: rootDir,
        stdout: 'inherit',
        stderr: 'inherit',
      });
      await proc.exited;
    }, 150);
  }
});
