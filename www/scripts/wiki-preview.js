import { escapeHtml } from './dom-utils.js';

const SHOW_DELAY = 300;
const HIDE_DELAY = 200;
const SUMMARY_API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';

/**
 * Wikipedia hover preview for `a.wiki-term` links inside `container`.
 * Returns `{ hide }` so the caller can dismiss it on navigation.
 */
export default function createWikiPreview(container) {
    const cache = new Map();
    const previewEl = document.createElement('div');
    previewEl.className = 'wiki-preview';
    document.body.append(previewEl);

    let hoverTimer = null;
    let activeLink = null;

    function hide() {
        clearTimeout(hoverTimer);
        activeLink = null;
        previewEl.classList.remove('show');
    }

    function render(data) {
        const thumb = data.thumbnail
            ? `<img class="wiki-preview-thumb" src="${escapeHtml(data.thumbnail.source)}" alt="">`
            : '';
        previewEl.innerHTML = `<div class="wiki-preview-body">${thumb}<div>`
            + `<p class="wiki-preview-title">${escapeHtml(data.title || '')}</p>`
            + `<p class="wiki-preview-extract">${escapeHtml(data.extract || '')}</p></div></div>`;
    }

    function position(anchor) {
        const rect = anchor.getBoundingClientRect();
        const maxLeft = document.documentElement.clientWidth - previewEl.offsetWidth - 8;
        previewEl.style.top = `${rect.bottom + 8}px`;
        previewEl.style.left = `${Math.max(8, Math.min(rect.left, maxLeft))}px`;
        previewEl.classList.add('show');
    }

    async function show(anchor) {
        const title = decodeURIComponent(anchor.pathname.split('/wiki/')[1] || '');
        if (!title) return;

        position(anchor);

        if (cache.has(title)) {
            render(cache.get(title));
            return;
        }
        previewEl.innerHTML = '<p class="wiki-preview-status">Loading…</p>';

        try {
            const response = await fetch(`${SUMMARY_API}${encodeURIComponent(title)}`);
            if (!response.ok) throw new Error(`Wikipedia responded with ${response.status}`);
            const data = await response.json();
            cache.set(title, data);
            if (activeLink === anchor) render(data);
        } catch {
            if (activeLink === anchor) {
                previewEl.innerHTML = '<p class="wiki-preview-status">No preview available.</p>';
            }
        }
    }

    container.addEventListener('mouseover', (event) => {
        const anchor = event.target.closest('a.wiki-term');
        if (!anchor || anchor === activeLink) return;
        activeLink = anchor;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => show(anchor), SHOW_DELAY);
    });

    container.addEventListener('mouseout', (event) => {
        const anchor = event.target.closest('a.wiki-term');
        if (!anchor || anchor.contains(event.relatedTarget)) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(hide, HIDE_DELAY);
    });

    previewEl.addEventListener('mouseenter', () => clearTimeout(hoverTimer));
    previewEl.addEventListener('mouseleave', hide);
    window.addEventListener('scroll', hide, { passive: true });

    return { hide };
}