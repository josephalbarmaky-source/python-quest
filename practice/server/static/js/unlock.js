// Pure unlock / progress rules for the world map and region trails.

export function isQuestComplete(save, questId) {
  return Boolean(save && save.completed && save.completed[questId]);
}

export function regionProgress(region, save) {
  const total = region.quests.length;
  const done = region.quests.filter((quest) => isQuestComplete(save, quest.id)).length;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

export function questUnlocked(region, save, quest) {
  if (!save) return false;
  if (quest.order <= 1) return true;
  const previous = region.quests.find((candidate) => candidate.order === quest.order - 1);
  return previous ? isQuestComplete(save, previous.id) : false;
}

export function regionUnlocked(world, save, region) {
  if (!save) return false;
  const index = world.regions.findIndex((candidate) => candidate.id === region.id);
  if (index <= 0) return true;
  const previous = world.regions[index - 1];
  const last = previous.quests[previous.quests.length - 1];
  return last ? isQuestComplete(save, last.id) : false;
}

export function nextQuest(region, save) {
  return (
    region.quests.find(
      (quest) => !isQuestComplete(save, quest.id) && questUnlocked(region, save, quest),
    ) || null
  );
}

export function worldProgress(world, save) {
  const quests = world.regions.flatMap((region) => region.quests);
  const done = quests.filter((quest) => isQuestComplete(save, quest.id)).length;
  return { done, total: quests.length, percent: quests.length ? Math.round((done / quests.length) * 100) : 0 };
}

export function completedCount(save) {
  return save && save.completed ? Object.keys(save.completed).length : 0;
}
