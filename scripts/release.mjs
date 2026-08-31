#!/usr/bin/env node
// Bumps the version across every workspace package.json, commits, and tags it.
// Pushing the tag triggers the GitLab pipeline: build -> publish -> create release.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { execSync } from 'child_process';
import path from 'path';

const root = process.cwd();

function findWorkspacePackageJsonFiles() {
  const files = [path.join(root, 'package.json')];
  for (const dir of ['apps', 'packages']) {
    const base = path.join(root, dir);
    if (!existsSync(base)) continue;
    for (const name of readdirSync(base)) {
      const pkgPath = path.join(base, name, 'package.json');
      if (existsSync(pkgPath)) files.push(pkgPath);
    }
  }
  return files;
}

function bumpVersion(current, bump) {
  const match = current.match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!match) throw new Error(`Cannot parse current version "${current}"`);
  const [, major, minor, patch] = match.map(Number);
  switch (bump) {
    case 'major':
      return `${major + 1}.0.0`;
    case 'minor':
      return `${major}.${minor + 1}.0`;
    case 'patch':
      return `${major}.${minor}.${patch + 1}`;
    default:
      if (/^\d+\.\d+\.\d+$/.test(bump)) return bump;
      throw new Error(`Invalid bump type or version: "${bump}"`);
  }
}

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

const bumpArg = process.argv[2];
const shouldPush = process.argv.includes('--push');

if (!bumpArg) {
  console.error('Usage: pnpm release <patch|minor|major|x.y.z> [--push]');
  process.exit(1);
}

const status = execSync('git status --porcelain --untracked-files=no').toString().trim();
if (status) {
  console.error('Working tree has uncommitted changes to tracked files. Commit or stash before releasing.');
  process.exit(1);
}

const rootPkgPath = path.join(root, 'package.json');
const currentVersion = JSON.parse(readFileSync(rootPkgPath, 'utf8')).version;
const nextVersion = bumpVersion(currentVersion, bumpArg);

console.log(`Bumping version: ${currentVersion} -> ${nextVersion}`);

const files = findWorkspacePackageJsonFiles();
for (const file of files) {
  const content = readFileSync(file, 'utf8');
  const updated = content.replace(/"version":\s*"[^"]+"/, `"version": "${nextVersion}"`);
  if (updated === content) {
    console.warn(`  (skip, no "version" field found) ${path.relative(root, file)}`);
    continue;
  }
  writeFileSync(file, updated);
  console.log(`  updated ${path.relative(root, file)}`);
}

const tag = `v${nextVersion}`;
run(`git add ${files.map((f) => `"${f}"`).join(' ')}`);
run(`git commit -m "chore: bump version to ${nextVersion}"`);
run(`git tag ${tag}`);

console.log(`\nCreated tag ${tag}.`);
if (shouldPush) {
  run(`git push`);
  run(`git push origin ${tag}`);
  console.log(`\nPushed commit and tag ${tag} -- GitLab pipeline will build, publish, and create the release.`);
} else {
  console.log(`\nNext steps:\n  git push\n  git push origin ${tag}\n`);
}
