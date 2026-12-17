// A migrated completion remains reachable even when new prerequisite lessons
// precede it. It cannot stand in for those prerequisites to unlock more work.
export function canAccessLevel(completed, level, levels) {
  if (!level) return false;
  if (completed[level.id]) return true;
  const byKey = new Map(levels.map((entry) => [entry.key ?? entry.id, entry]));
  const visited = new Set();
  function prerequisitesComplete(candidate) {
    if (visited.has(candidate.id)) return false;
    visited.add(candidate.id);
    const prerequisites =
      candidate.prerequisites ?? (candidate.id > 1 ? [candidate.id - 1] : []);
    const satisfied = prerequisites.every((key) => {
      const prerequisite = byKey.get(key);
      return (
        prerequisite &&
        completed[prerequisite.id] &&
        prerequisitesComplete(prerequisite)
      );
    });
    visited.delete(candidate.id);
    return satisfied;
  }
  return prerequisitesComplete(level);
}

export function nextRequiredLevelId(completed, levels) {
  return (
    levels.find(
      (level) =>
        !completed[level.id] && canAccessLevel(completed, level, levels),
    )?.id ??
    levels.at(-1)?.id ??
    1
  );
}
