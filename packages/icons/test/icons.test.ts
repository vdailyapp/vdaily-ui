import { describe, it, expect, mock } from 'bun:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dir, '..');
const svgDir = path.join(rootDir, 'svg');
const metaPath = path.join(rootDir, 'meta.json');

describe('@vdailyapp/icons verification', () => {
  const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg'));
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

  it('svg files count matches meta.json keys', () => {
    expect(svgFiles.length).toBe(Object.keys(meta).length);
  });

  it('renders web icons properly with react-dom/server', async () => {
    // Dynamic import web bundle or components
    const webIndex = await import('../src/generated/web/index.js');
    expect(Object.keys(webIndex).length).toBeGreaterThanOrEqual(svgFiles.length);

    for (const file of svgFiles) {
      const name = path.basename(file, '.svg');
      const pascalName = `${name
        .split('-')
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join('')}Icon`;

      const Component = (webIndex as any)[pascalName];
      expect(Component).toBeDefined();

      // Render standard
      const html1 = renderToString(React.createElement(Component, { size: 20, color: '#0D766E' }));
      expect(html1).toContain('<svg');
      expect(html1).toContain('viewBox="0 0 24 24"');
      expect(html1).toContain('width="20"');
      expect(html1).toContain('height="20"');
      expect(html1).toContain('aria-hidden="true"');

      // Render with title
      const html2 = renderToString(
        React.createElement(Component, { size: 24, title: 'Test Icon' })
      );
      expect(html2).toContain('role="img"');
      expect(html2).toContain('aria-label="Test Icon"');
      expect(html2).toContain('<title>Test Icon</title>');
    }
  });

  it('renders native components using mocked react-native-svg', async () => {
    // Mock react-native-svg
    mock.module('react-native-svg', () => ({
      Svg: (props: any) => React.createElement('mock-svg', props),
      Path: (props: any) => React.createElement('mock-path', props),
      Circle: (props: any) => React.createElement('mock-circle', props),
      Rect: (props: any) => React.createElement('mock-rect', props),
      Line: (props: any) => React.createElement('mock-line', props),
      Polyline: (props: any) => React.createElement('mock-polyline', props),
      Polygon: (props: any) => React.createElement('mock-polygon', props),
      Ellipse: (props: any) => React.createElement('mock-ellipse', props),
    }));

    const nativeIndex = await import('../src/generated/native/index.js');
    for (const file of svgFiles) {
      const name = path.basename(file, '.svg');
      const pascalName = `${name
        .split('-')
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join('')}Icon`;

      const Component = (nativeIndex as any)[pascalName];
      expect(Component).toBeDefined();

      const html = renderToString(
        React.createElement(Component, { size: 24, color: '#14B8A6', title: 'Native Icon' })
      );
      expect(html).toContain('mock-svg');
      expect(html).toContain('viewBox="0 0 24 24"');
      expect(html).toContain('accessibilityLabel="Native Icon"');
    }
  });

  it('supports tree-shaking correctly', async () => {
    const tmpEntry = path.join(rootDir, 'test-tree-shake.js');
    fs.writeFileSync(
      tmpEntry,
      `import { CheckIcon } from './src/generated/web/index.js';\nconsole.log(CheckIcon);`,
      'utf-8'
    );

    const buildResult = await Bun.build({
      entrypoints: [tmpEntry],
      target: 'browser',
      format: 'esm',
      external: ['react', 'react-dom'],
    });

    fs.unlinkSync(tmpEntry);
    expect(buildResult.success).toBe(true);

    const outputCode = await buildResult.outputs[0].text();
    expect(outputCode).toContain('CheckIcon');
    // Ensure it doesn't include PersonNode
    expect(outputCode).not.toContain('PersonNode');
  });
});
