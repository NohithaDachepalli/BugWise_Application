export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

export function getStatusCounts(bugs = []) {
  return bugs.reduce(
    (acc, bug) => {
      acc.total += 1;
      acc[bug.status] = (acc[bug.status] || 0) + 1;
      return acc;
    },
    { total: 0, Open: 0, 'In Progress': 0, Fixed: 0 }
  );
}

export function getCategoryCounts(bugs = []) {
  return bugs.reduce((acc, bug) => {
    const category = bug.category || 'Uncategorized';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
}
