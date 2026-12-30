import { readdirSync } from 'fs';
import { defineConfig } from 'rollup';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import url from '@rollup/plugin-url';
import terser from '@rollup/plugin-terser';
import svgr from '@svgr/rollup';
import external from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import typescriptEngine from 'typescript';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import esbuild from 'rollup-plugin-esbuild';
import { optimizeLodashImports } from '@optimize-lodash/rollup-plugin';
import { visualizer } from 'rollup-plugin-visualizer';

// Index files that only re-export are dropped by Rollup unless they are entries.
// The `./components/*` export needs one per component.
const componentEntries = readdirSync('./src/components', { recursive: true })
  .filter((file) => /^[^/]+\/index\.tsx?$/.test(file))
  .map((file) => `./src/components/${file}`);

export default defineConfig([
  {
    input: ['./src/index.ts', ...componentEntries],
    output: [
      {
        dir: 'dist',
        format: 'cjs',
        exports: 'named',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].cjs',
      },
      {
        dir: 'dist',
        format: 'es',
        exports: 'named',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].mjs',
      },
    ],
    plugins: [
      esbuild({ minify: false, sourceMap: true, target: 'es2015' }),
      external({ includeDependencies: true }),
      resolve(),
      commonjs(),
      svgr(),
      url(),
      typescript({
        tsconfig: './tsconfig.json',
        typescript: typescriptEngine,
        sourceMap: true,
      }),
      terser(),
      optimizeLodashImports(),
      visualizer(),
    ],
  },
  {
    input: './src/styles.css', // File CSS đầu vào
    output: {
      file: './dist/styles.css', // File CSS đầu ra
    },
    plugins: [
      postcss({
        extract: true, // Xuất file CSS riêng biệt
        minimize: true, // Tối ưu hóa CSS
        sourceMap: true, // Tạo source map (tuỳ chọn)
        plugins: [tailwindcss(), autoprefixer()],
      }),
    ],
  },
]);
