import { getCategory } from '../data/categories';

export const normalize = (s = '') =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

function scoreToken(d, t) {
  const name = normalize(d.name);
  if (name.startsWith(t)) return 100;
  if (name.split(' ').some((w) => w.startsWith(t))) return 90;
  if (name.includes(t)) return 70;
  if (d.keywords.some((k) => normalize(k).startsWith(t))) return 60;
  if (d.keywords.some((k) => normalize(k).includes(t))) return 45;
  if (normalize(d.state).includes(t)) return 50;
  if (normalize(d.region) === t) return 40;
  if (d.categories.some((c) => normalize(getCategory(c)?.label).includes(t))) return 30;
  if (d.attractions.some((a) => normalize(a.name).includes(t))) return 25;
  if (normalize(`${d.tagline} ${d.shortDescription}`).includes(t)) return 10;
  return 0;
}

/** Returns destinations ranked by relevance. Every token must match something. */
export function searchDestinations(list, query, limit = Infinity) {
  const tokens = normalize(query).split(' ').filter(Boolean);
  if (!tokens.length) return list.slice(0, limit);
  return list
    .map((d) => {
      const scores = tokens.map((t) => scoreToken(d, t));
      return { d, score: scores.every((s) => s > 0) ? scores.reduce((a, b) => a + b, 0) : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.d);
}
