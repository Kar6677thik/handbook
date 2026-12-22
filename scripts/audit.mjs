#!/usr/bin/env node
// Reports which docs pages need attention: stale, never verified, unowned,
// or still containing TODO markers. With --repos it also asks GitHub which
// projects have commits newer than their page. Plain Node, no dependencies.
//
//   npm run audit            # print the report
//   npm run audit -- --strict  # also exit 1 if any page is stale (for CI)
//   npm run audit -- --repos   # also list projects that moved on since their page was written

import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../src/content/docs/', import.meta.url));
const DAY = 24 * 60 * 60 * 1000;
const strict = process.argv.includes('--strict');

async function* walk(dir) {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(path);
		else if (/\.mdx?$/.test(entry.name)) yield path;
	}
}

function frontmatter(text) {
	const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	const data = {};
	if (!match) return data;
	for (const line of match[1].split(/\r?\n/)) {
		const kv = line.match(/^(\w+):\s*(.*)$/); // top-level keys only
		if (kv) data[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim();
	}
	return data;
}

const rows = [];
for await (const file of walk(ROOT)) {
	const text = await readFile(file, 'utf8');
	const fm = frontmatter(text);
	if (fm.template === 'splash') continue;
	const reviewEvery = Number(fm.reviewEvery) || 90;
	const checked = fm.lastVerified || fm.commandsRun;
	const verified = checked ? new Date(checked) : null;
	const age = verified ? Math.floor((Date.now() - verified.getTime()) / DAY) : null;
	rows.push({
		page: relative(ROOT, file).replaceAll('\\', '/'),
		owner: fm.owner && fm.owner !== 'TODO' ? fm.owner : null,
		age,
		ran: !fm.lastVerified && Boolean(fm.commandsRun),
		repo: fm.repo,
		repoCommit: fm.repoCommit,
		stale: age !== null && age > reviewEvery,
		todos: (text.match(/\bTODO\b/g) ?? []).length,
	});
}
rows.sort((a, b) => a.page.localeCompare(b.page));

const section = (title, list, fmt) => {
	console.log(`\n${title} (${list.length})`);
	for (const r of list) console.log(`  ${fmt(r)}`);
};

const stale = rows.filter((r) => r.stale);
const unverified = rows.filter((r) => r.age === null);
const unowned = rows.filter((r) => !r.owner);
const withTodos = rows.filter((r) => r.todos > 0).sort((a, b) => b.todos - a.todos);
const totalTodos = rows.reduce((n, r) => n + r.todos, 0);

console.log(`Docs audit: ${rows.length} pages`);
section('Stale: checked too long ago', stale, (r) => `${r.page}  (${r.age} days)`);
section('Never checked', unverified, (r) => r.page);
section('Commands run, but not yet checked by a person', rows.filter((r) => r.ran && !r.stale), (r) => r.page);
section('No owner', unowned, (r) => r.page);
section(`Open TODOs: ${totalTodos} total`, withTodos, (r) => `${String(r.todos).padStart(3)}  ${r.page}`);

if (process.argv.includes('--repos')) {
	// Public API, no login needed (60 requests an hour). GITHUB_TOKEN raises that if set.
	const headers = { accept: 'application/vnd.github+json', 'user-agent': 'handbook-audit' };
	if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const projects = rows.filter((r) => r.repo && r.repoCommit);
	const results = await Promise.all(
		projects.map(async (r) => {
			try {
				const res = await fetch(`https://api.github.com/repos/${r.repo}/compare/${r.repoCommit}...HEAD`, { headers });
				if (!res.ok) return { ...r, error: `GitHub answered ${res.status}` };
				return { ...r, ahead: (await res.json()).ahead_by };
			} catch (e) {
				return { ...r, error: e.message };
			}
		}),
	);
	section('Projects with commits newer than their page', results.filter((r) => r.ahead > 0), (r) => `${r.page}  ${r.repo} is ${r.ahead} ahead of ${r.repoCommit}`);
	section('Projects that could not be checked', results.filter((r) => r.error), (r) => `${r.page}  ${r.error}`);
}

const done = rows.filter((r) => !r.stale && !r.ran && r.age !== null && r.owner && r.todos === 0).length;
console.log(`\nComplete & current: ${done}/${rows.length} pages`);

if (strict && stale.length) process.exit(1);
