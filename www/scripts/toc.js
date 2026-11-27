import { headingLevel } from './dom-utils.js';

const CHEVRON = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" '
    + 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Strips "1." numbering and trailing ?! from heading text.
const cleanText = (text) => text
    .replace(/^\d+(\.\d+)*\.?\s*/, '')
    .replace(/\s*[?!]+\s*$/, '')
    .trim();

/**
 * Builds the nested section tree. The first heading is the page title, so it is skipped.
 */
export function buildTocItems(headings) {
    const root = { level: 0, children: [] };
    const stack = [root];

    headings.slice(1).forEach((heading) => {
        const level = headingLevel(heading);
        while (stack.at(-1).level >= level) stack.pop();

        const parent = stack.at(-1);
        const item = {
            id: heading.id,
            heading,
            text: cleanText(heading.textContent),
            level,
            children: [],
            parent: parent === root ? null : parent,
            index: parent.children.length,
            siblings: parent.children,
        };
        parent.children.push(item);
        stack.push(item);
    });

    return root.children;
}

function setExpanded(node, open) {
    node.classList.toggle('expanded', open);
    node.querySelector('.toc-toggle').setAttribute('aria-expanded', open);
    node.lastElementChild.hidden = !open;
}

function buildList(items, registry, branches) {
    const list = document.createElement('ul');

    items.forEach((item) => {
        const node = document.createElement('li');
        node.className = 'toc-node';
        node.innerHTML = '<div class="toc-row"><span class="toc-spacer"></span><a></a></div>';

        const link = node.querySelector('a');
        link.href = `#${item.id}`;
        link.textContent = item.text;
        registry.set(item.id, { node, link, item });

        if (item.children.length) {
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'toc-toggle';
            toggle.innerHTML = CHEVRON;
            toggle.setAttribute('aria-label', `Toggle ${item.text} subsections`);
            node.querySelector('.toc-spacer').replaceWith(toggle);

            const sub = buildList(item.children, registry, branches);
            sub.className = 'toc-children';
            node.classList.add('has-children');
            node.append(sub);
            branches.push(node);
            setExpanded(node, false);
        }

        list.append(node);
    });

    return list;
}

/**
 * Collapsible contents tree.
 * A single delegated listener handles every toggle button.
 */
export function createToc(items) {
    const registry = new Map();
    const branches = [];
    const el = buildList(items, registry, branches);
    let currentEntry = null;
    let highlighted = [];

    el.addEventListener('click', (event) => {
        const toggle = event.target.closest('.toc-toggle');
        if (!toggle) return;
        const node = toggle.closest('.toc-node');
        setExpanded(node, !node.classList.contains('expanded'));
    });

    // Highlights a topic and opens the sections around it.
    function setCurrent(id) {
        currentEntry?.link.classList.remove('current');
        highlighted.forEach((node) => node.classList.remove('has-current'));
        highlighted = [];
        currentEntry = null;
        branches.forEach((node) => setExpanded(node, false));

        const entry = id && registry.get(id);
        if (!entry) return;

        currentEntry = entry;
        entry.link.classList.add('current');

        let { parent } = entry.item;
        while (parent) {
            const { node } = registry.get(parent.id);
            node.classList.add('has-current');
            setExpanded(node, true);
            highlighted.push(node);
            parent = parent.parent;
        }
    }

    const expandAll = (open) => branches.forEach((node) => setExpanded(node, open));

    return { el, setCurrent, expandAll };
}