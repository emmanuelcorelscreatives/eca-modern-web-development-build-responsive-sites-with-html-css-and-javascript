export const PREFERENCE_KEY = 'cedar-stone.preferences';
export const DEFAULTS = Object.freeze({ category: 'all', sort: 'source', spacing: 'comfortable' });
const allowed = {
  category: ['all', 'care', 'planning'],
  sort: ['source', 'name'],
  spacing: ['comfortable', 'compact'],
};

export function normalizePreferences(value) {
  return Object.fromEntries(Object.entries(allowed).map(([key, choices]) => {
    const candidate = value?.[key];
    return [key, choices.includes(candidate) ? candidate : DEFAULTS[key]];
  }));
}

export function readPreferences(storage) {
  try { return normalizePreferences(JSON.parse(storage().getItem(PREFERENCE_KEY))); }
  catch { return { ...DEFAULTS }; }
}
export function savePreferences(storage, value) {
  try { storage().setItem(PREFERENCE_KEY, JSON.stringify(normalizePreferences(value))); }
  catch { /* The current page still works when storage is blocked. */ }
}

export function validateServices(payload) {
  if (!Array.isArray(payload?.services)) return null;
  const ids = new Set();
  for (const service of payload.services) {
    if (!service || typeof service !== 'object' || Array.isArray(service) ||
        typeof service.id !== 'string' || !/^[a-z0-9-]+$/.test(service.id) || ids.has(service.id) ||
        !['care', 'planning'].includes(service.category) ||
        !['name', 'summary'].every(key => typeof service[key] === 'string' && service[key].trim())) return null;
    ids.add(service.id);
  }
  return payload.services;
}

export function selectServices(items, { category, sort }) {
  const result = items.filter(item => category === 'all' || item.category === category);
  if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return result;
}
