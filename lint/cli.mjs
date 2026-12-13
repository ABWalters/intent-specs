#!/usr/bin/env node
// Linter for behaviour specs, flows and the tests that cover them. Run with --help for usage.
// Output: file:line level message (levels: error, warning, report, fixed). Errors exit 1,
// reports and warnings exit 0, bad usage or a missing path exits 2.
import { resolve } from 'node:path';
import { missingPath } from './lib/files.mjs';
import { lintTree } from './lib/run.mjs';

const USAGE = `usage: intent-specs-lint [options] <spec.md | specs-dir>...
  --fix             rewrite stale reference-link footers in flow files
  --flows <dir>     flows folder (repeatable); default: the sibling flows/ of a specs/ dir
  --tests <path>    file or directory, relative to --root, scanned for "covers: area.slug"
                    (repeatable); default: files named *.test.*, *.spec.*, *_test.*, test_*.py
  --root <dir>      where to look for tests (default: the working directory)
  --summary         hide report lines; still print errors, warnings and the counts
  openspec/ dirs lint their spec.md files; other dirs lint every *.md below them.`;

function parseArgs(argv) {
  const opts = {
    specArgs: [],
    flowDirs: [],
    testPaths: [],
    root: process.cwd(),
    fix: false,
    summary: false,
  };
  const takes = { '--flows': 'flowDirs', '--tests': 'testPaths', '--root': 'root' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--fix') opts.fix = true;
    else if (a === '--summary') opts.summary = true;
    else if (a === '--help' || a === '-h') return { help: true };
    else if (takes[a]) {
      const value = argv[++i];
      if (value === undefined) return { error: `${a} needs a value` };
      if (Array.isArray(opts[takes[a]])) opts[takes[a]].push(value);
      else opts[takes[a]] = resolve(value);
    } else if (a.startsWith('--')) return { error: `unknown option ${a}` };
    else opts.specArgs.push(a);
  }
  return opts.specArgs.length ? opts : { error: 'no spec path given' };
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help || opts.error) {
  if (opts.error) console.error(`error: ${opts.error}`);
  console.error(USAGE);
  process.exit(opts.help ? 0 : 2);
}
for (const path of [...opts.specArgs, ...opts.flowDirs]) {
  const problem = missingPath(path);
  if (problem) {
    console.error(`error: ${problem}`);
    process.exit(2);
  }
}

const findings = lintTree(opts);
const count = { error: 0, warning: 0, report: 0 };
for (const f of findings) {
  if (f.level in count) count[f.level]++;
  if (opts.summary && f.level === 'report') continue;
  console.log(`${f.file}:${f.line} ${f.level} ${f.msg}`);
}
console.log(`${count.error} error(s), ${count.warning} warning(s), ${count.report} report(s)`);
process.exit(count.error > 0 ? 1 : 0);
