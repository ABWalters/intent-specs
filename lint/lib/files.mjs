// Which Markdown files are specs or flows.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

const hidden = (f) => f.split(sep).some((p) => p.startsWith('.'));
// A README is an index or ID map, never a spec or a flow.
const isReadme = (f) => basename(f).toLowerCase() === 'readme.md';

// Every file below a dir, skipping hidden entries and node_modules.
function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile()) yield path;
  }
}

export function missingPath(arg) {
  return existsSync(arg) ? null : `no such path: ${arg}`;
}

function markdownIn(dir, only) {
  const found = readdirSync(dir, { recursive: true }).map(String);
  return found
    .filter((f) => !hidden(f) && !isReadme(f) && (only ? basename(f) === only : f.endsWith('.md')))
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile())
    .sort();
}

// A file is used as given. A directory under an `openspec/` path yields its spec.md files;
// any other directory yields its *.md files, at any depth (folder capabilities: index.md
// plus area files), except README.md.
export function specFiles(args) {
  return args.flatMap((arg) => {
    if (!statSync(arg).isDirectory()) return [arg];
    return markdownIn(arg, resolve(arg).split(sep).includes('openspec') ? 'spec.md' : null);
  });
}

// Spec files below a root, used only to resolve references: *.md under a `specs` folder, or
// spec.md under an `openspec` folder.
export function specTreeFiles(root) {
  return [...walk(root)]
    .filter((f) => {
      const parts = relative(root, f).split(sep);
      if (!f.endsWith('.md') || isReadme(f)) return false;
      return parts.includes('specs') || (parts.includes('openspec') && basename(f) === 'spec.md');
    })
    .sort();
}

export function flowFiles(dirs) {
  return dirs.flatMap((dir) => markdownIn(dir, null));
}

// docs/specs -> docs/flows, openspec/specs -> openspec/flows, when that folder exists.
export function defaultFlowDirs(specArgs) {
  return specArgs
    .filter((a) => statSync(a).isDirectory() && basename(resolve(a)) === 'specs')
    .map((a) => join(dirname(a), 'flows'))
    .filter((d) => existsSync(d));
}
