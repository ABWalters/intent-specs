#!/usr/bin/env node
// Keeps the `github:ABWalters/intent-specs#vX.Y.Z` install pins in the docs, and the version
// fields in the skills and marketplace manifest, at the package version.
// Usage: node scripts/release.mjs [--check] [--strict] [--root <dir>]
// Without --check, stale values are rewritten in place. --check writes nothing and exits 1 when
// a pin or version is stale. --strict also fails when a SKILL.md or the marketplace manifest is
// missing, or when one has no pin or version field.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const REPO_SLUG = 'github:ABWalters/intent-specs';
const PIN_RE = /github:ABWalters\/intent-specs#v\d+\.\d+\.\d+(?:-[\w.-]*\w)?/g;
const SKILL_FILES = ['skills/intent-specs/SKILL.md', 'skills/intent-flows/SKILL.md'];
const OTHER_FILES = ['README.md', 'examples/README.md'];
const MARKETPLACE = '.claude-plugin/marketplace.json';
// Groups: text before the version, the version, text after it.
const SKILL_VERSION_RE = /(^metadata:\n\s+version: ")([^"]*)(")/m;
const MARKETPLACE_VERSION_RE = /("metadata"\s*:\s*\{[^}]*?"version"\s*:\s*")([^"]*)(")/;
const VERSION_FILES = [
  ...SKILL_FILES.map((rel) => ({ rel, re: SKILL_VERSION_RE })),
  { rel: MARKETPLACE, re: MARKETPLACE_VERSION_RE },
];

function parseArgs(argv) {
  const opts = { check: false, strict: false, root: REPO };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') opts.check = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '--root') {
      if (argv[i + 1] === undefined) return { error: '--root needs a value' };
      opts.root = resolve(argv[++i]);
    } else return { error: `unknown argument ${a}` };
  }
  return opts;
}

// The files that may carry pins: the two SKILL.md files, two READMEs and docs/*.md.
function pinFiles(root) {
  const docs = join(root, 'docs');
  const docFiles = existsSync(docs)
    ? readdirSync(docs).filter((f) => f.endsWith('.md')).sort().map((f) => `docs/${f}`)
    : [];
  return [...SKILL_FILES, ...OTHER_FILES, ...docFiles];
}

// Checks (or rewrites) one file's pins; returns true when it is a failure.
function syncPins(root, rel, want, opts) {
  const path = join(root, rel);
  const isSkill = SKILL_FILES.includes(rel);
  if (!existsSync(path)) {
    if (opts.strict && isSkill) console.error(`error: missing ${rel}`);
    return opts.strict && isSkill;
  }
  const text = readFileSync(path, 'utf8');
  const pins = text.match(PIN_RE) ?? [];
  if (pins.length === 0) {
    if (opts.strict && isSkill) console.error(`error: no ${REPO_SLUG} pin in ${rel}`);
    return opts.strict && isSkill;
  }
  if (pins.every((p) => p === want)) return false;
  if (opts.check) {
    console.log(`${rel}: stale pin(s), expected ${want} (run npm run release)`);
    return true;
  }
  writeFileSync(path, text.replace(PIN_RE, want));
  console.log(`updated ${rel}`);
  return false;
}

// Checks (or rewrites) one file's version field; returns true when it is a failure.
// A missing SKILL.md is reported by syncPins, so only the manifest is reported here.
function syncVersion(root, { rel, re }, version, opts) {
  const path = join(root, rel);
  if (!existsSync(path)) {
    const fail = opts.strict && !SKILL_FILES.includes(rel);
    if (fail) console.error(`error: missing ${rel}`);
    return fail;
  }
  const text = readFileSync(path, 'utf8');
  const m = text.match(re);
  if (!m) {
    if (opts.strict) console.error(`error: no version field in ${rel}`);
    return opts.strict;
  }
  if (m[2] === version) return false;
  if (opts.check) {
    console.log(`${rel}: version is ${m[2]}, expected ${version} (run npm run release)`);
    return true;
  }
  writeFileSync(path, text.replace(re, (_, before, _old, after) => before + version + after));
  console.log(`updated ${rel}`);
  return false;
}

function main(argv) {
  const opts = parseArgs(argv);
  if (opts.error) {
    console.error(`error: ${opts.error}`);
    return 2;
  }
  const pkg = JSON.parse(readFileSync(join(opts.root, 'package.json'), 'utf8'));
  const pin = `${REPO_SLUG}#v${pkg.version}`;
  let failed = false;
  for (const rel of pinFiles(opts.root)) {
    if (syncPins(opts.root, rel, pin, opts)) failed = true;
  }
  for (const target of VERSION_FILES) {
    if (syncVersion(opts.root, target, pkg.version, opts)) failed = true;
  }
  return failed ? 1 : 0;
}

process.exitCode = main(process.argv.slice(2));
