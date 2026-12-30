// يسحب المستودعات العامة من GitHub ويحدّث data/github.json
import { readFileSync, writeFileSync } from 'node:fs';
const site = JSON.parse(readFileSync('content/site.json', 'utf8'));
const file = 'data/github.json';
const headers = { 'User-Agent': site.github, Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
try {
  const r = await fetch(`https://api.github.com/users/${site.github}/repos?per_page=100&sort=pushed`, { headers });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  const all = await r.json();
  const own = `${site.github}.github.io`;
  const repos = all
    .filter(x => !x.private && !x.fork && !x.archived && x.name !== own && (site.repos.includes(x.name) || x.description))
    .map(x => ({ name: x.name, language: x.language, pushed: x.pushed_at, stars: x.stargazers_count, description: x.description, page: x.has_pages ? `https://${own}/${x.name}/` : null }));
  if (!repos.length) throw new Error('no repositories');
  const old = JSON.parse(readFileSync(file, 'utf8')), days = (Date.now() - Date.parse(old.fetchedAt)) / 864e5;
  if (JSON.stringify(old.repos) === JSON.stringify(repos) && days < 25) { console.log('no change'); process.exit(0); }
  writeFileSync(file, JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n');
  console.log(`updated ${repos.length} repositories`);
} catch (e) { console.log(`kept the previous data (${e.message})`); }
