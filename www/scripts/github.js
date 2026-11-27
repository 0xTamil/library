import { API_BASE, RAW_BASE, REPO } from './config.js';

async function fetchJson(path) {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
    return response.json();
}

export async function fetchReadme() {
    const response = await fetch(`${RAW_BASE}README.md?_=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
    return response.text();
}

export async function fetchLastUpdated() {
    const [latest] = await fetchJson(`/commits?path=README.md&sha=${REPO.branch}&per_page=1`);
    return new Date(latest.commit.committer.date);
}

export const fetchRepoStats = () => fetchJson('');

export const fetchContributors = () => fetchJson('/contributors?per_page=12');