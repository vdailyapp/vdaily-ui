import { readFileSync } from 'fs';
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

const packageJson = JSON.parse(readFileSync('./package.json'));

export default defineConfig([
  {
    input: './src/index.ts',
    output: [
      {
        file: packageJson.main,
        format: 'cjs',
        exports: 'named',
        sourcemap: true,
      },
      {
        file: packageJson.module,
        format: 'es',
        exports: 'named',
        sourcemap: true,
      }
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
