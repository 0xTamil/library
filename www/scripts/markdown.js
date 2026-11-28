/* global marked, hljs */
import { BLOB_BASE, HEADING_SELECTOR, RAW_BASE } from './config.js';
import { collectSiblings, headingLevel, isHeading } from './dom-utils.js';

const ABSOLUTE_URL = /^(https?:)?\/\//i;

export function slugify(text, seen) {
    const base = text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-') || 'section';

    let slug = base;
    let suffix = 0;
    while (seen.has(slug)) {
        suffix += 1;
        slug = `${base}-${suffix}`;
    }
    seen.add(slug);
    return slug;
}

// The hand-written table of contents is dropped, the contents box replaces it.
function stripManualToc(root) {
    const heading = [...root.querySelectorAll(HEADING_SELECTOR)]
        .find((h) => /^table of contents$/i.test(h.textContent.trim()));
    if (!heading) return;

    const level = headingLevel(heading);
    const doomed = [heading];
    let node = heading.nextElementSibling;
    while (node && !(isHeading(node) && headingLevel(node) <= level)) {
        doomed.push(node);
        if (node.tagName === 'HR') break;
        node = node.nextElementSibling;
    }
    doomed.forEach((n) => n.remove());
}

function prepareLinks(root) {
    root.querySelectorAll('a[href]').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (href.startsWith('#') || href.startsWith('mailto:')) return;

        if (ABSOLUTE_URL.test(href)) {
            anchor.setAttribute('target', '_blank');
            anchor.setAttribute('rel', 'noopener');
            if (href.includes('wikipedia.org/wiki/')) anchor.classList.add('wiki-term');
        } else {
            anchor.setAttribute('href', new URL(href, BLOB_BASE).href);
        }
    });

    root.querySelectorAll('img[src]').forEach((image) => {
        const src = image.getAttribute('src');
        if (!ABSOLUTE_URL.test(src) && !src.startsWith('data:')) {
            image.setAttribute('src', new URL(src, RAW_BASE).href);
        }
    });
}

const TAG_PATTERN = /^(\s*)\((free|paid)\)/i;

// Turns "(free)" / "(paid)" right after a link into a small tag.
function prepareTags(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];

    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement.closest('pre, code, a')) continue;
        const prev = node.previousSibling;
        const afterLink = prev && prev.nodeType === 1 && (prev.matches('a') || prev.querySelector('a'));
        if (afterLink && TAG_PATTERN.test(node.nodeValue)) hits.push(node);
    }

    hits.forEach((node) => {
        const [match, space, kind] = node.nodeValue.match(TAG_PATTERN);
        const tag = document.createElement('span');
        tag.className = `tag tag-${kind.toLowerCase()}`;
        tag.textContent = kind.toLowerCase();
        node.nodeValue = node.nodeValue.slice(match.length);
        node.before(space, tag);
    });
}

/**
 * Turns README markdown into a detached DOM tree with ids, fixed links
 * and highlighted code. Returns the tree and its headings.
 */
export function parseReadme(markdown) {
    const source = document.createElement('div');
    source.innerHTML = marked.parse(markdown, { gfm: true });
    stripManualToc(source);
    prepareLinks(source);
    prepareTags(source);

    const headings = [...source.querySelectorAll(HEADING_SELECTOR)];
    const seen = new Set();
    headings.forEach((heading) => heading.setAttribute('id', slugify(heading.textContent, seen)));

    if (window.hljs) {
        source.querySelectorAll('pre code').forEach((block) => hljs.highlightElement(block));
    }

    return { source, headings };
}