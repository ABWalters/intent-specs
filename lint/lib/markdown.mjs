// Small Markdown helpers shared by the spec and flow linters.

export const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const stripClosing = (s) => s.replace(/[ \t]+#+[ \t]*$/, '').trim();

// Lines in a file; a trailing newline does not add a line.
export function splitLines(text) {
  const lines = text.split('\n');
  if (lines.length > 1 && lines.at(-1) === '') lines.pop();
  return lines;
}

// Marks fenced-code lines so headings and steps inside code are ignored.
export function scanFences(lines) {
  const starts = new Set();
  const inside = new Set();
  let open = null;
  lines.forEach((text, i) => {
    const m = text.match(/^\s*(`{3,}|~{3,})/);
    if (!open && m) {
      open = m[1];
      starts.add(i);
      inside.add(i);
    } else if (open) {
      inside.add(i);
      if (m && m[1][0] === open[0] && m[1].length >= open.length) open = null;
    }
  });
  return { starts, inside };
}

export function parseHeadings(lines, fences) {
  const heads = [];
  lines.forEach((text, i) => {
    if (fences.inside.has(i)) return;
    const m = text.match(/^(#{1,6})\s+(.*?)\s*$/);
    if (m) heads.push({ level: m[1].length, text: m[2], i });
  });
  return heads;
}

// GitHub's heading anchor: the rendered text lowercased, markup dropped (backticks go, the
// code stays), anything but letters, digits, `_`, `-` and spaces removed, spaces to hyphens.
// So `redline.submit` in a heading becomes `redlinesubmit`. Verified against github.com.
export function githubSlug(heading) {
  return stripClosing(heading)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*~]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}
