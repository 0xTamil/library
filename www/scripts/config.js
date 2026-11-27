export const REPO = Object.freeze({
    owner: 'nira-community',
    repo: 'awesome-low-level',
    branch: 'main',
    name: 'Awesome Low-Level',
});

export const REPO_URL = `https://github.com/${REPO.owner}/${REPO.repo}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO.owner}/${REPO.repo}/${REPO.branch}/`;
export const BLOB_BASE = `${REPO_URL}/blob/${REPO.branch}/`;
export const HISTORY_URL = `${REPO_URL}/commits/${REPO.branch}/README.md`;
export const API_BASE = `https://api.github.com/repos/${REPO.owner}/${REPO.repo}`;

export const HEADING_SELECTOR = 'h1,h2,h3,h4,h5,h6';