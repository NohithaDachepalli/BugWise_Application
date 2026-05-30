const FILE_PATH_REGEX =
  /(?:at\s+|in\s+)?([A-Za-z]:[\\/][^\s:]+\.[a-zA-Z]+|\/[^\s:]+\.[a-zA-Z]+)(?::\d+)?/g;

export function extractSuspectedFiles(text = '') {
  const matches = new Set();
  let match;

  while ((match = FILE_PATH_REGEX.exec(text)) !== null) {
    matches.add(match[1]);
  }

  return [...matches].slice(0, 5);
}
