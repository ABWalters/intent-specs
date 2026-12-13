// Warnings for implementation detail inside a requirement.
const SOURCE_EXT = /\.(ts|tsx|js|jsx|mjs|cjs|py|go|rs|java|kt|rb|swift|sh)$/i;

function looksLikePath(code) {
  if (/\s/.test(code) || /^https?:/.test(code)) return false;
  return (code.includes('/') && /\.[a-z]{1,5}$/i.test(code)) || SOURCE_EXT.test(code);
}

export function implementationHints(lines, from, to, fences, warn) {
  let tableWarned = false;
  for (let i = from; i < to; i++) {
    if (fences.starts.has(i)) {
      warn(i, 'fenced code block inside a requirement (keep detail out of specs)');
    }
    if (fences.inside.has(i)) continue;
    const text = lines[i];
    if (/^\s*\|.*\|\s*$/.test(text) && !tableWarned) {
      warn(i, 'Markdown table inside a requirement (keep field lists out of specs)');
      tableWarned = true;
    }
    for (const m of text.matchAll(/`([^`]+)`/g)) {
      if (looksLikePath(m[1])) {
        warn(i, `inline code looks like a file path: \`${m[1]}\` (behaviour only)`);
      }
    }
  }
}
