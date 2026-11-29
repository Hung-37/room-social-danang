export function median(values) {
  const sorted = [...values].sort((a,b) => a-b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid-1] + sorted[mid]) / 2;
}

// Instance-based regression: each independent advertisement has one vote.
export function comparableRent(training, cluster, area, excludedId) {
  if (!Number.isFinite(area) || area <= 0) return null;
  const neighbors = training.filter(row =>
    row.cluster === cluster && !row.ids.includes(excludedId) &&
    Math.abs(Math.log(row.area / area)) <= Math.log(1.4)
  ).sort((a,b) => Math.abs(Math.log(a.area / area)) - Math.abs(Math.log(b.area / area))).slice(0,5);
  if (neighbors.length < 3) return null;
  return {
    monthly: median(neighbors.map(row => row.rent)),
    count: neighbors.length,
    minArea: Math.min(...neighbors.map(row => row.area)),
    maxArea: Math.max(...neighbors.map(row => row.area)),
  };
}
