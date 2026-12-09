export const interests = [
  { id: 'memory', label: 'Robot memory', path: 'research/robot-memory/#robot-memory-demo', link: 'Try the assistive robot' },
  { id: 'planning', label: 'Robot planning', path: 'favorite-papers/?topic=Robot+planning', link: 'Browse planning papers' },
  { id: 'graphs', label: 'Knowledge graphs', path: 'publications/maver-kg/#maver-kg-demo', link: 'Try the knowledge graph walkthrough' },
] as const;

export const sections = [
  { id: 'research', label: 'Research', interest: 'memory' },
  { id: 'favorite-papers', label: 'Favorite papers', interest: 'planning' },
  { id: 'publications', label: 'Publications', interest: 'graphs' },
] as const;

export type InterestId = typeof interests[number]['id'];
export type SectionId = typeof sections[number]['id'];
export type VisitorMemory = { interest: InterestId | null; visits: SectionId[] };

export const memoryKey = 'mm-visitor-graph';

export function readMemory(): VisitorMemory | null {
  try {
    const raw = localStorage.getItem(memoryKey);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!Array.isArray(value?.visits)) return null;
    const visits: unknown[] = value.visits;
    return {
      interest: interests.find(({ id }) => id === value.interest)?.id ?? null,
      visits: [...new Set(visits.filter((visit): visit is SectionId => sections.some(({ id }) => id === visit)))],
    };
  } catch {
    return null;
  }
}

export function storeMemory(memory: VisitorMemory): boolean {
  try {
    localStorage.setItem(memoryKey, JSON.stringify(memory));
    return true;
  } catch {
    return false;
  }
}

export function startMemory(): VisitorMemory {
  return { interest: null, visits: [] };
}

export function recommend(memory: VisitorMemory) {
  const interest = interests.find(({ id }) => id === memory.interest);
  if (interest) return { ...interest, reason: 'You chose ' + interest.label.toLowerCase() + '.' };

  const section = sections.find(({ id }) => id === memory.visits[0]);
  const match = interests.find(({ id }) => id === section?.interest);
  if (section && match) return { ...match, reason: 'You visited ' + section.label + '.' };
}
