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

export function isSpanish(pathname: string) {
  return pathname === pathTo('es') || pathname.startsWith(pathTo('es/'));
}

export function localPath(path: string, spanish: boolean) {
  return pathTo((spanish ? 'es/' : '') + path.replace(/^\//, ''));
}

export function translator(pathname: string) {
  const spanish = isSpanish(pathname);
  return (english: string, translation: string) => spanish ? translation : english;
}
