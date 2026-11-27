import { HISTORY_URL, REPO, REPO_URL } from './config.js';
import { collectSiblings, escapeHtml, headingLevel, isHeading } from './dom-utils.js';
import {
    fetchContributors,
    fetchLastUpdated,
    fetchReadme,
    fetchRepoStats,
} from './github.js';
import { parseReadme } from './markdown.js';
import { buildTocItems, createToc } from './toc.js';
import createWikiPreview from './wiki-preview.js';

const $ = (id) => document.getElementById(id);

const dom = {
    content: $('content'),
    hub: $('hub'),
    tocBox: $('tocBox'),
    toc: $('toc'),
    tocHide: $('tocHide'),
    tocExpandAll: $('tocExpandAll'),
    community: $('community'),
    crumbs: $('crumbs'),
    pager: $('pager'),
    stats: $('cmStats'),
    contributors: $('cmContribs'),
    avatars: $('cmAvatars'),
};

const state = {
    source: null,
    toc: null,
    items: [],
    itemsById: new Map(),
    lastRoute: null,
    updatedAt: null,
};

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' });
const numberFormat = new Intl.NumberFormat(undefined, { notation: 'compact' });
const wikiPreview = createWikiPreview(dom.content);
const noop = () => { };

/* views */
// Heading plus everything up to the next heading of the same or higher level.
function getSectionNodes(item) {
    const { heading } = item;
    const level = headingLevel(heading);
    const body = collectSiblings(
        heading.nextElementSibling,
        (node) => isHeading(node) && headingLevel(node) <= level,
    );
    return [heading, ...body];
}

// Everything before the first section.
function getIntroNodes() {
    const stop = state.items[0]?.heading;
    return collectSiblings(state.source.firstElementChild, (node) => node === stop);
}

function placeUpdated() {
    if (!state.updatedAt) return;
    dom.content.querySelector('.meta')?.remove();

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.innerHTML = `Last updated ${dateFormat.format(state.updatedAt)}`
        + ` · <a href="${HISTORY_URL}" target="_blank" rel="noopener">history</a>`;

    const first = dom.content.firstElementChild;
    if (first && isHeading(first)) first.after(meta);
    else dom.content.prepend(meta);
}

function showNodes(nodes) {
    dom.content.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
    placeUpdated();
}

function setTocOpen(open) {
    dom.tocBox.classList.toggle('collapsed', !open);
    dom.tocHide.textContent = open ? 'hide' : 'show';
    dom.tocHide.setAttribute('aria-expanded', open);
}

const nextOf = (item) => {
    let current = item;
    while (current) {
        if (current.index < current.siblings.length - 1) return current.siblings[current.index + 1];
        current = current.parent;
    }
    return null;
};

const prevOf = (item) => (item.index > 0 ? item.siblings[item.index - 1] : item.parent);

const pagerLink = (className, label, item) => (item
    ? `<a class="${className}" href="#${item.id}"><span>${label}</span>`
    + `<strong>${escapeHtml(item.text)}</strong></a>`
    : '');

function renderHome() {
    document.title = REPO.name;
    dom.crumbs.hidden = true;
    dom.pager.hidden = true;
    dom.community.hidden = false;

    showNodes(getIntroNodes());
    dom.content.after(dom.hub);
    setTocOpen(true);
    state.toc?.setCurrent(state.lastRoute);

    if (state.lastRoute) dom.hub.scrollIntoView();
    else window.scrollTo(0, 0);
}

function renderSection(item) {
    document.title = `${item.text} · ${REPO.name}`;
    dom.community.hidden = true;

    const trail = [];
    for (let parent = item.parent; parent; parent = parent.parent) trail.unshift(parent);

    dom.crumbs.innerHTML = [
        '<a href="#">Contents</a>',
        ...trail.map((parent) => `<a href="#${parent.id}">${escapeHtml(parent.text)}</a>`),
        `<span aria-current="page">${escapeHtml(item.text)}</span>`,
    ].join('<span aria-hidden="true">›</span>');
    dom.crumbs.hidden = false;

    dom.content.before(dom.hub);
    setTocOpen(false);
    state.toc.setCurrent(item.id);

    showNodes(getSectionNodes(item));
    const title = dom.content.firstElementChild;
    title.classList.add('view-title');
    title.tabIndex = -1;

    const prev = prevOf(item);
    const next = nextOf(item);
    dom.pager.innerHTML = pagerLink('pager-prev', '← Previous', prev)
        + pagerLink('pager-next', 'Next →', next);
    dom.pager.hidden = !prev && !next;

    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
}

function getRouteId() {
    const raw = window.location.hash.slice(1);
    try {
        return decodeURIComponent(raw);
    } catch {
        return raw;
    }
}

function route() {
    if (!state.source) return;
    wikiPreview.hide();

    const item = state.itemsById.get(getRouteId());
    if (item) renderSection(item);
    else renderHome();
    state.lastRoute = item?.id ?? null;
}

/* github info */
function renderStats(repo) {
    dom.stats.innerHTML = `<span><b>${numberFormat.format(repo.stargazers_count)}</b> stars</span>`
        + `<span><b>${numberFormat.format(repo.forks_count)}</b> forks</span>`
        + `<span><b>${numberFormat.format(repo.subscribers_count)}</b> watching</span>`;
    dom.stats.hidden = false;
}

function renderContributors(people) {
    dom.avatars.innerHTML = people.map((person) => (
        `<a href="${escapeHtml(person.html_url)}" target="_blank" rel="noopener"`
        + ` title="${escapeHtml(person.login)}">`
        + `<img src="${escapeHtml(person.avatar_url)}&s=56" alt="${escapeHtml(person.login)}"`
        + ' width="28" height="28" loading="lazy"></a>'
    )).join('')
        + `<a class="cm-more" href="${REPO_URL}/graphs/contributors" target="_blank"`
        + ' rel="noopener">all →</a>';
    dom.contributors.hidden = !people.length;
}

function loadGitHubInfo() {
    fetchLastUpdated()
        .then((date) => {
            state.updatedAt = date;
            if (state.source) placeUpdated();
        })
        .catch(noop);
    fetchRepoStats().then(renderStats).catch(noop);
    fetchContributors().then(renderContributors).catch(noop);
}

/* load */
function indexItems(items) {
    items.forEach((item) => {
        state.itemsById.set(item.id, item);
        indexItems(item.children);
    });
}

function render(markdown) {
    const { source, headings } = parseReadme(markdown);
    state.source = source;
    state.items = buildTocItems(headings);
    state.itemsById.clear();
    indexItems(state.items);

    dom.tocBox.hidden = !state.items.length;
    if (state.items.length) {
        state.toc = createToc(state.items);
        dom.toc.replaceChildren(state.toc.el);
    }

    route();
}

async function loadReadme() {
    try {
        render(await fetchReadme());
    } catch (error) {
        dom.content.innerHTML = '<p class="error">Couldn\'t load the README from GitHub right now.<br>'
            + `<small>${escapeHtml(error.message)}</small><br>`
            + '<button type="button" id="retry">Try again</button></p>';
        $('retry').addEventListener('click', loadReadme);
    }
}

function init() {
    window.history.scrollRestoration = 'manual';
    document.title = REPO.name;

    dom.tocHide.addEventListener('click', () => {
        setTocOpen(dom.tocBox.classList.contains('collapsed'));
    });

    dom.tocExpandAll.addEventListener('click', () => {
        const open = dom.tocExpandAll.textContent === 'expand all';
        state.toc.expandAll(open);
        dom.tocExpandAll.textContent = open ? 'collapse all' : 'expand all';
    });

    window.addEventListener('hashchange', route);

    loadReadme();
    loadGitHubInfo();
}

init();