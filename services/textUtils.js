const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'when', 'while',
  'with', 'without', 'on', 'in', 'at', 'to', 'for', 'from', 'by', 'of', 'is',
  'are', 'was', 'were', 'be', 'been', 'this', 'that', 'these', 'those', 'it',
  'as', 'we', 'you', 'they', 'i', 'he', 'she', 'them', 'our', 'your', 'their',
  'app', 'page', 'screen', 'click', 'error', 'issue', 'bug', 'fails', 'failed',
]);

export function normalizeText(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s:/._-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractKeywords(text = '', limit = 8) {
  const tokens = normalizeText(text).split(' ').filter(Boolean);
  const counts = new Map();

  for (const token of tokens) {
    if (STOPWORDS.has(token) || token.length < 3) {
      continue;
    }
    counts.set(token, (counts.get(token) || 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([token]) => token);
}

