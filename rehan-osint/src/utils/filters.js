import { tools } from '../data/tools.js';
import { categories } from '../data/categories.js';

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
export const toolById = Object.fromEntries(tools.map((t) => [t.id, t]));
export const toolsIn = (categoryId) => tools.filter((t) => t.category === categoryId);

export const LEVELS = ['Beginner', 'Intermediate'];
export const ACCESS = ['Browser', 'Desktop', 'Extension', 'Data'];
export const PRICING = [
  ['free', 'Free'],
  ['freemium', 'Freemium or tiered'],
  ['paid', 'Has paid options'],
  ['account', 'Account required'],
];

// Filter groups are derived from the PDF's own labels; the labels shown are never changed.
export function priceGroups(pricing) {
  const p = pricing.toLowerCase();
  if (p === 'account required') return ['account'];
  const groups = [];
  if (p.startsWith('free') && !p.startsWith('freemium')) groups.push('free');
  if (/freemium|tier|core|paid/.test(p)) groups.push('freemium');
  if (p.includes('paid')) groups.push('paid');
  return groups;
}

export const EMPTY_FILTERS = { query: '', category: '', level: '', access: '', pricing: '', favoritesOnly: false, sort: 'framework' };

const fold = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

// Every word of the query must appear somewhere; matches in the name rank first.
export function score(tool, query) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return 1;
  const name = fold(tool.name);
  const category = fold(categoryById[tool.category].name);
  const rest = fold(`${tool.description} ${tool.note} ${tool.access} ${tool.pricing} ${tool.difficulty} ${tool.url}`);
  let total = 0;
  for (const w of words) {
    if (name.startsWith(w)) total += 12;
    else if (name.includes(w)) total += 8;
    else if (category.includes(w)) total += 4;
    else if (rest.includes(w)) total += 1;
    else return 0;
  }
  return total;
}

export function filterTools(f, favorites = []) {
  const found = tools.filter((t) =>
    score(t, f.query) > 0 &&
    (!f.category || t.category === f.category) &&
    (!f.level || t.difficulty.includes(f.level)) &&
    (!f.access || t.access.toLowerCase().includes(f.access.toLowerCase())) &&
    (!f.pricing || priceGroups(t.pricing).includes(f.pricing)) &&
    (!f.favoritesOnly || favorites.includes(t.id)));
  if (f.sort === 'az') return found.sort((a, b) => a.name.localeCompare(b.name));
  if (f.sort === 'za') return found.sort((a, b) => b.name.localeCompare(a.name));
  return found;
}
