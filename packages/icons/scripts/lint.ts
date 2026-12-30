import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_TAGS = new Set([
  'svg',
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
]);

const FORBIDDEN_WORDS = [
  'sparkle',
  'magic',
  'wand',
  'robot',
  'bot',
  'ai-',
  'brain',
  'chip',
];

const ALLOWED_DASHARRAY_ICONS = new Set([
  'state-draft',
  'step-todo',
  'loader',
  // if more needed, define here
]);

export interface LintError {
  file: string;
  rule: string;
  message: string;
  fix: string;
}

export function lintSvg(
  filename: string,
  svgContent: string,
  allowedDasharray: Set<string> = ALLOWED_DASHARRAY_ICONS
): LintError[] {
  const errors: LintError[] = [];
  const baseName = path.basename(filename, '.svg');

  // Check file name kebab-case
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(baseName)) {
    errors.push({
      file: filename,
      rule: 'filename-kebab-case',
      message: `File name "${baseName}" is not valid kebab-case.`,
      fix: 'Rename file to lowercase letters, numbers, separated by hyphens.',
    });
  }

  // Check forbidden words in file name
  for (const word of FORBIDDEN_WORDS) {
    if (baseName.includes(word)) {
      errors.push({
        file: filename,
        rule: 'forbidden-metaphor-name',
        message: `File name "${baseName}" contains forbidden word "${word}".`,
        fix: 'Avoid magic, robot, chip metaphors. Use grounded office/agent workspace concepts.',
      });
    }
  }

  // Check <svg viewBox="0 0 24 24">
  const viewBoxMatch = svgContent.match(/viewBox="([^"]+)"/);
  if (!viewBoxMatch || viewBoxMatch[1].trim() !== '0 0 24 24') {
    errors.push({
      file: filename,
      rule: 'viewbox-24',
      message: `viewBox must be "0 0 24 24", found "${viewBoxMatch ? viewBoxMatch[1] : 'none'}".`,
      fix: 'Set viewBox="0 0 24 24" on the root <svg> element.',
    });
  }

  // Check width/height hardcoded on root svg
  const rootSvgTagMatch = svgContent.match(/<svg\b([^>]*)>/);
  if (rootSvgTagMatch) {
    const rootAttrs = rootSvgTagMatch[1];
    if (/(?<!stroke-)\bwidth="/i.test(rootAttrs) || /(?<!stroke-)\bheight="/i.test(rootAttrs)) {
      errors.push({
        file: filename,
        rule: 'no-fixed-width-height',
        message: 'Root <svg> should not have hardcoded width or height.',
        fix: 'Remove width and height attributes from <svg> element.',
      });
    }
  }

  // Check forbidden elements/containers
  const tagMatches = svgContent.matchAll(/<([a-zA-Z0-9]+)\b([^>]*)>/g);
  for (const match of tagMatches) {
    const tagName = match[1].toLowerCase();
    const attrs = match[2];

    if (!ALLOWED_TAGS.has(tagName)) {
      errors.push({
        file: filename,
        rule: 'disallowed-tag',
        message: `Disallowed tag <${tagName}> found.`,
        fix: `Only use ${Array.from(ALLOWED_TAGS).join(', ')}. Avoid g, defs, filter, mask, clipPath, linearGradient, text, use, etc.`,
      });
    }

    // Check stroke-dasharray
    if (/stroke-dasharray/i.test(attrs)) {
      if (!allowedDasharray.has(baseName)) {
        errors.push({
          file: filename,
          rule: 'stroke-dasharray-restricted',
          message: `stroke-dasharray is only allowed on draft/loader icons (${Array.from(allowedDasharray).join(', ')}).`,
          fix: 'Remove stroke-dasharray or use a solid stroke.',
        });
      }
    }

    // Check stroke attributes
    const strokeMatch = attrs.match(/\bstroke="([^"]*)"/);
    if (strokeMatch) {
      if (strokeMatch[1] !== 'currentColor' && strokeMatch[1] !== 'none') {
        errors.push({
          file: filename,
          rule: 'stroke-color',
          message: `stroke must be "currentColor" or "none", found "${strokeMatch[1]}".`,
          fix: 'Change stroke to "currentColor" (or "none" on solid circle dots).',
        });
      }
    }

    // Check fill attributes
    const fillMatch = attrs.match(/\bfill="([^"]*)"/);
    if (fillMatch) {
      if (fillMatch[1] !== 'currentColor' && fillMatch[1] !== 'none') {
        errors.push({
          file: filename,
          rule: 'fill-color',
          message: `fill must be "currentColor" or "none", found "${fillMatch[1]}".`,
          fix: 'Only "none" (or "currentColor" for solid dots) is permitted.',
        });
      }
    }

    // Check stroke-width
    const swMatch = attrs.match(/\bstroke-width="([^"]*)"/);
    if (swMatch && swMatch[1] !== '1.5') {
      errors.push({
        file: filename,
        rule: 'stroke-width-1.5',
        message: `stroke-width must be "1.5", found "${swMatch[1]}".`,
        fix: 'Set stroke-width="1.5".',
      });
    }

    // Check linecap/linejoin if present
    const lcMatch = attrs.match(/\bstroke-linecap="([^"]*)"/);
    if (lcMatch && lcMatch[1] !== 'round') {
      errors.push({
        file: filename,
        rule: 'stroke-linecap-round',
        message: `stroke-linecap must be "round", found "${lcMatch[1]}".`,
        fix: 'Set stroke-linecap="round".',
      });
    }
    const ljMatch = attrs.match(/\bstroke-linejoin="([^"]*)"/);
    if (ljMatch && ljMatch[1] !== 'round') {
      errors.push({
        file: filename,
        rule: 'stroke-linejoin-round',
        message: `stroke-linejoin must be "round", found "${ljMatch[1]}".`,
        fix: 'Set stroke-linejoin="round".',
      });
    }
  }

  // Check coordinates out of [1, 23]
  // Match d="..." or cx, cy, r, x, y, x1, y1, x2, y2, points
  const coordAttrs = svgContent.matchAll(/\b(?:cx|cy|x|y|x1|y1|x2|y2)="([^"]+)"/g);
  for (const cm of coordAttrs) {
    const val = parseFloat(cm[1]);
    if (!isNaN(val) && (val < 1 || val > 23)) {
      errors.push({
        file: filename,
        rule: 'coordinates-bounds',
        message: `Coordinate ${val} is outside safe drawing boundary [1, 23].`,
        fix: 'Ensure all shapes stay within the 20x20 safe box (2px padding, coordinates in [1, 23]).',
      });
    }
  }

  // Parse path coordinates by tracking SVG path command stream
  const pathDMatches = svgContent.matchAll(/\bd="([^"]+)"/g);
  for (const pd of pathDMatches) {
    const d = pd[1];
    // Split into tokens: commands and numbers
    const tokens = d.match(/[a-df-z]|[-+]?(?:\d*\.\d+|\d+)/gi);
    if (!tokens) continue;

    let currentX = 0;
    let currentY = 0;
    let currentCmd = '';

    let i = 0;
    while (i < tokens.length) {
      const token = tokens[i];
      if (/^[a-df-z]$/i.test(token)) {
        currentCmd = token;
        i++;
        continue;
      }

      // It's a number, interpret according to currentCmd
      const num = parseFloat(token);
      i++;

      if (currentCmd === 'M' || currentCmd === 'L' || currentCmd === 'T') {
        const x = num;
        const y = i < tokens.length && !/^[a-df-z]$/i.test(tokens[i]) ? parseFloat(tokens[i++]) : currentY;
        currentX = x;
        currentY = y;
      } else if (currentCmd === 'm' || currentCmd === 'l' || currentCmd === 't') {
        const dx = num;
        const dy = i < tokens.length && !/^[a-df-z]$/i.test(tokens[i]) ? parseFloat(tokens[i++]) : 0;
        currentX += dx;
        currentY += dy;
      } else if (currentCmd === 'H') {
        currentX = num;
      } else if (currentCmd === 'h') {
        currentX += num;
      } else if (currentCmd === 'V') {
        currentY = num;
      } else if (currentCmd === 'v') {
        currentY += num;
      } else if (currentCmd === 'C') {
        // C x1 y1, x2 y2, x y
        const x1 = num;
        const y1 = parseFloat(tokens[i++] || '0');
        const x2 = parseFloat(tokens[i++] || '0');
        const y2 = parseFloat(tokens[i++] || '0');
        const x = parseFloat(tokens[i++] || '0');
        const y = parseFloat(tokens[i++] || '0');
        currentX = x;
        currentY = y;
        if (x1 < 0 || x1 > 24 || y1 < 0 || y1 > 24 || x2 < 0 || x2 > 24 || y2 < 0 || y2 > 24) {
          errors.push({
            file: filename,
            rule: 'coordinates-bounds',
            message: `Control point (${x1}, ${y1}) or (${x2}, ${y2}) is outside [0, 24].`,
            fix: 'Keep control points inside canvas boundaries.',
          });
        }
      } else if (currentCmd === 'c') {
        // c dx1 dy1, dx2 dy2, dx dy
        const dx1 = num;
        const dy1 = parseFloat(tokens[i++] || '0');
        const dx2 = parseFloat(tokens[i++] || '0');
        const dy2 = parseFloat(tokens[i++] || '0');
        const dx = parseFloat(tokens[i++] || '0');
        const dy = parseFloat(tokens[i++] || '0');
        currentX += dx;
        currentY += dy;
      } else if (currentCmd === 'S' || currentCmd === 'Q') {
        const x2 = num;
        const y2 = parseFloat(tokens[i++] || '0');
        const x = parseFloat(tokens[i++] || '0');
        const y = parseFloat(tokens[i++] || '0');
        currentX = x;
        currentY = y;
      } else if (currentCmd === 's' || currentCmd === 'q') {
        const dx2 = num;
        const dy2 = parseFloat(tokens[i++] || '0');
        const dx = parseFloat(tokens[i++] || '0');
        const dy = parseFloat(tokens[i++] || '0');
        currentX += dx;
        currentY += dy;
      } else if (currentCmd === 'A') {
        // A rx ry x-axis-rotation large-arc-flag sweep-flag x y
        const rx = num;
        const ry = parseFloat(tokens[i++] || '0');
        const rot = parseFloat(tokens[i++] || '0');
        const large = parseFloat(tokens[i++] || '0');
        const sweep = parseFloat(tokens[i++] || '0');
        const x = parseFloat(tokens[i++] || '0');
        const y = parseFloat(tokens[i++] || '0');
        currentX = x;
        currentY = y;
      } else if (currentCmd === 'a') {
        const rx = num;
        const ry = parseFloat(tokens[i++] || '0');
        const rot = parseFloat(tokens[i++] || '0');
        const large = parseFloat(tokens[i++] || '0');
        const sweep = parseFloat(tokens[i++] || '0');
        const dx = parseFloat(tokens[i++] || '0');
        const dy = parseFloat(tokens[i++] || '0');
        currentX += dx;
        currentY += dy;
      }

      if (currentX < 0 || currentX > 24 || currentY < 0 || currentY > 24) {
        errors.push({
          file: filename,
          rule: 'coordinates-bounds',
          message: `Point (${currentX.toFixed(2)}, ${currentY.toFixed(2)}) is outside canvas [0, 24].`,
          fix: 'Keep path endpoints inside [0, 24].',
        });
        break;
      }
    }
  }

  return errors;
}

export function runLint(rootDir: string): boolean {
  const svgDir = path.join(rootDir, 'svg');
  const metaPath = path.join(rootDir, 'meta.json');

  if (!fs.existsSync(svgDir)) {
    console.error(`SVG directory not found: ${svgDir}`);
    return false;
  }

  const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg'));
  let meta: Record<string, any> = {};
  if (fs.existsSync(metaPath)) {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
  } else {
    console.error(`meta.json not found: ${metaPath}`);
    return false;
  }

  const allErrors: LintError[] = [];
  const svgNames = new Set(svgFiles.map((f) => path.basename(f, '.svg')));
  const metaNames = new Set(Object.keys(meta));

  // Check 1-to-1 between svg and meta.json
  for (const svgName of svgNames) {
    if (!metaNames.has(svgName)) {
      allErrors.push({
        file: `${svgName}.svg`,
        rule: 'meta-sync',
        message: `Missing entry in meta.json for "${svgName}".`,
        fix: `Add an entry for "${svgName}" with category, label, and keywords in meta.json.`,
      });
    }
  }

  for (const metaName of metaNames) {
    if (!svgNames.has(metaName)) {
      allErrors.push({
        file: 'meta.json',
        rule: 'meta-sync',
        message: `Entry "${metaName}" in meta.json does not have matching svg file.`,
        fix: `Create svg/${metaName}.svg or remove entry from meta.json.`,
      });
    }
  }

  // Lint each svg file
  for (const file of svgFiles) {
    const fullPath = path.join(svgDir, file);
    const content = fs.readFileSync(fullPath, 'utf-8');
    const errs = lintSvg(file, content);
    allErrors.push(...errs);
  }

  if (allErrors.length > 0) {
    console.error(`\n❌ Lint found ${allErrors.length} error(s):`);
    for (const err of allErrors) {
      console.error(
        `\n[${err.file}] - Rule: ${err.rule}\n  Reason: ${err.message}\n  Fix: ${err.fix}`
      );
    }
    return false;
  }

  console.log(`✅ Lint passed! Checked ${svgFiles.length} SVG files and meta.json.`);
  return true;
}

if (import.meta.main) {
  const iconsRoot = path.resolve(import.meta.dir, '..');
  const success = runLint(iconsRoot);
  if (!success) {
    process.exit(1);
  }
}
