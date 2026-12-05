/**
 * Lightweight frontmatter parser (browser-compatible).
 * Parses YAML-style frontmatter from markdown strings.
 */
export function parseFrontmatter(raw) {
  if (typeof raw !== 'string') {
    // Handle cases where Vite returns a module object instead of a string
    if (raw && typeof raw === 'object' && raw.default) {
      raw = raw.default;
    } else {
      return { data: {}, content: String(raw || '') };
    }
  }

  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const yamlBlock = match[1];
  const content = match[2];
  const data = {};

  for (const line of yamlBlock.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    if (!key || !value) continue;

    // Handle arrays written as [item1, item2]
    if (value.startsWith('[') && value.endsWith(']')) {
      const inner = value.slice(1, -1).trim();
      if (inner === '') {
        value = [];
      } else {
        value = inner
          .split(',')
          .map((v) => v.trim().replace(/^['"]|['"]$/g, ''))
          .filter(Boolean);
      }
    }
    // Strip surrounding quotes
    else if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    data[key] = value;
  }

  return { data, content };
}

/**
 * Load all blog posts from the content/blog directory.
 * Uses Vite's import.meta.glob for static analysis at build time.
 *
 * We try multiple import strategies for maximum Vite compatibility.
 */
let _cachedPosts = null;

export function loadBlogPosts() {
  if (_cachedPosts) return _cachedPosts;

  // Vite 5+ raw import syntax
  const modules = import.meta.glob('/src/content/blog/*.md', {
    query: '?raw',
    eager: true,
  });

  const posts = Object.entries(modules).map(([filepath, mod]) => {
    const slug = filepath.split('/').pop().replace('.md', '');

    // Handle both { default: "..." } and direct string returns
    const raw = typeof mod === 'string' ? mod : (mod?.default ?? '');
    const { data, content } = parseFrontmatter(raw);

    // Normalize tags — ensure it's always an array
    let tags = data.tags;
    if (typeof tags === 'string') {
      tags = [tags];
    } else if (!Array.isArray(tags)) {
      tags = [];
    }

    return {
      slug,
      content,
      title: data.title || 'Untitled',
      date: data.date || '',
      tags,
      excerpt: data.excerpt || '',
    };
  });

  // Sort by date descending (newest first)
  _cachedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  return _cachedPosts;
}