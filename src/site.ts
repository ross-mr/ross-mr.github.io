import { getCollection, getEntry } from 'astro:content';

export function pathTo(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export async function getProfile() {
  const entry = await getEntry('profile', 'miranda');
  if (!entry) throw new Error('Missing profile content');
  return entry;
}

export async function getResearch() {
  const entries = await getCollection('research', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}
