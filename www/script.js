(() => {
    const HEADINGS = "h1,h2,h3,h4,h5,h6";
    const ABSOLUTE_URL = /^(https?:)?\/\//i;
    const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
    const levelOf = (h) => Number(h.tagName[1]);

    const $ = (id) => document.getElementById(id);
    const contentEl = $("content");
    const tocEl = $("toc");
    const tocBox = $("tocBox");
    const tocHideBtn = $("tocHide");
    const tocExpandBtn = $("tocExpandAll");
    const crumbsEl = $("crumbs");
    const pagerEl = $("pager");

    let source = null;
    let toc = null;
    let tocItems = [];
    let lastRoute = null;
    const byId = new Map();

    history.scrollRestoration = "manual";
    document.title = REPO.name;
    $("sourceLink").href = REPO_URL;

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    const link = (id, html) => `<a href="#${escapeHtml(id)}">${html}</a>`;

    // prepare README
    function stripManualToc(root) {
        const heading = [...root.querySelectorAll(HEADINGS)]
            .find((h) => /^table of contents$/i.test(h.textContent.trim()));
        if (!heading) return;

        const level = levelOf(heading);
        const remove = [heading];
        for (let n = heading.nextElementSibling; n; n = n.nextElementSibling) {
            if (isHeading(n) && levelOf(n) <= level) break;
            remove.push(n);
            if (n.tagName === "HR") break;
        }
        remove.forEach((n) => n.remove());
    }

    function prepareLinks(root) {
        root.querySelectorAll("a[href]").forEach((a) => {
            const href = a.getAttribute("href");
            if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;

            if (ABSOLUTE_URL.test(href)) {
                a.target = "_blank";
                a.rel = "noopener";
                if (/wikipedia\.org\/wiki\//.test(href)) a.classList.add("wiki-term");
            } else {
                a.href = new URL(href, BLOB_BASE).href;
            }
        });

        root.querySelectorAll("img[src]").forEach((img) => {
            const src = img.getAttribute("src");
            if (src && !ABSOLUTE_URL.test(src) && !src.startsWith("data:")) {
                img.src = new URL(src, RAW_BASE).href;
            }
        });
    }

    // slicing views
    const headingEl = (id) => source.querySelector(`#${CSS.escape(id)}`);

    function sectionNodes(id) {
        const h = headingEl(id);
        if (!h) return [];
        const nodes = [h];
        for (let n = h.nextElementSibling; n && !(isHeading(n) && levelOf(n) <= levelOf(h)); n = n.nextElementSibling) {
            nodes.push(n);
        }
        return nodes;
    }

    function introNodes() {
        const stop = tocItems[0] && headingEl(tocItems[0].id);
        const nodes = [];
        for (let n = source.firstElementChild; n && n !== stop; n = n.nextElementSibling) nodes.push(n);
        return nodes;
    }

    const showNodes = (nodes) => contentEl.replaceChildren(...nodes.map((n) => n.cloneNode(true)));

    const nextOf = (item) => {
        for (let it = item; it; it = it.parent) {
            if (it.index < it.siblings.length - 1) return it.siblings[it.index + 1];
        }
        return null;
    };
    const prevOf = (item) => (item.index > 0 ? item.siblings[item.index - 1] : item.parent);

    // contents box
    function setTocOpen(open) {
        tocBox.classList.toggle("collapsed", !open);
        tocHideBtn.textContent = open ? "hide" : "show";
        tocHideBtn.setAttribute("aria-expanded", String(open));
    }

    tocHideBtn.addEventListener("click", () => setTocOpen(tocBox.classList.contains("collapsed")));

    tocExpandBtn.addEventListener("click", () => {
        const open = tocExpandBtn.textContent === "expand all";
        toc?.expandAll(open);
        tocExpandBtn.textContent = open ? "collapse all" : "expand all";
    });

    // views
    function renderHome() {
        document.title = REPO.name;
        crumbsEl.hidden = pagerEl.hidden = true;

        showNodes(introNodes());
        contentEl.after(tocBox);
        setTocOpen(true);
        toc?.setCurrent(lastRoute);

        if (lastRoute && !tocBox.hidden) tocBox.scrollIntoView({ block: "start" });
        else window.scrollTo(0, 0);
    }

    function renderSection(item) {
        document.title = `${item.text} · ${REPO.name}`;

        const trail = [];
        for (let p = item.parent; p; p = p.parent) trail.unshift(p);
        crumbsEl.innerHTML = [
            `<a href="#">Contents</a>`,
            ...trail.map((p) => link(p.id, escapeHtml(p.text))),
            `<span aria-current="page">${escapeHtml(item.text)}</span>`,
        ].join('<span aria-hidden="true">›</span>');
        crumbsEl.hidden = false;

        contentEl.before(tocBox);
        setTocOpen(false);
        toc?.setCurrent(item.id);

        showNodes(sectionNodes(item.id));
        const title = contentEl.firstElementChild;
        title?.classList.add("view-title");
        if (title) title.tabIndex = -1;

        const prev = prevOf(item);
        const next = nextOf(item);
        pagerEl.innerHTML =
            (prev ? link(prev.id, `<span>← Previous</span><strong>${escapeHtml(prev.text)}</strong>`).replace("<a ", '<a class="pager-prev" ') : "") +
            (next ? link(next.id, `<span>Next →</span><strong>${escapeHtml(next.text)}</strong>`).replace("<a ", '<a class="pager-next" ') : "");
        pagerEl.hidden = !prev && !next;

        window.scrollTo(0, 0);
        title?.focus({ preventScroll: true });
    }

    function route() {
        if (!source) return;
        hideWikiPreview();
        const item = byId.get(decodeURIComponent(location.hash.slice(1)));
        if (item) renderSection(item);
        else renderHome();
        lastRoute = item?.id ?? null;
    }

    window.addEventListener("hashchange", route);

    // wikipedia hover preview
    const wikiCache = new Map();
    let previewEl = null;
    let hoverTimer = null;
    let activeLink = null;

    function getPreviewEl() {
        if (!previewEl) {
            previewEl = document.createElement("div");
            previewEl.className = "wiki-preview";
            previewEl.addEventListener("mouseenter", () => clearTimeout(hoverTimer));
            previewEl.addEventListener("mouseleave", hideWikiPreview);
            document.body.append(previewEl);
        }
        return previewEl;
    }

    function hideWikiPreview() {
        clearTimeout(hoverTimer);
        activeLink = null;
        previewEl?.classList.remove("show");
    }

    function renderPreview(data) {
        const thumb = data.thumbnail
            ? `<img class="wiki-preview-thumb" src="${escapeHtml(data.thumbnail.source)}" alt="">`
            : "";
        previewEl.innerHTML = `<div class="wiki-preview-body">${thumb}<div>
            <p class="wiki-preview-title">${escapeHtml(data.title || "")}</p>
            <p class="wiki-preview-extract">${escapeHtml(data.extract || "")}</p></div></div>`;
    }

    async function showWikiPreview(a) {
        const title = decodeURIComponent(a.pathname.split("/wiki/")[1] || "");
        if (!title) return;

        const box = getPreviewEl();
        const rect = a.getBoundingClientRect();
        const maxLeft = window.scrollX + document.documentElement.clientWidth - box.offsetWidth - 8;
        box.style.top = `${rect.bottom + window.scrollY + 8}px`;
        box.style.left = `${Math.max(8, Math.min(rect.left + window.scrollX, maxLeft))}px`;
        box.classList.add("show");

        if (wikiCache.has(title)) return renderPreview(wikiCache.get(title));
        box.innerHTML = `<p class="wiki-preview-status">Loading…</p>`;

        try {
            const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
            if (!res.ok) throw new Error("Not found");
            const data = await res.json();
            wikiCache.set(title, data);
            if (activeLink === a) renderPreview(data);
        } catch {
            if (activeLink === a) box.innerHTML = `<p class="wiki-preview-status">No preview available.</p>`;
        }
    }

    contentEl.addEventListener("mouseover", (e) => {
        const a = e.target.closest("a.wiki-term");
        if (!a || a === activeLink || a.contains(e.relatedTarget)) return;
        activeLink = a;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => showWikiPreview(a), 300);
    });

    contentEl.addEventListener("mouseout", (e) => {
        const a = e.target.closest("a.wiki-term");
        if (!a || a.contains(e.relatedTarget)) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(hideWikiPreview, 200);
    });

    // load
    function render(markdown) {
        source = document.createElement("div");
        source.innerHTML = marked.parse(markdown, { gfm: true, breaks: false });
        stripManualToc(source);
        prepareLinks(source);

        const headings = [...source.querySelectorAll(HEADINGS)];
        const seen = new Set();
        headings.forEach((h) => (h.id = slugifyHeading(h.textContent, seen)));

        if (typeof hljs !== "undefined") {
            source.querySelectorAll("pre code").forEach((block) => hljs.highlightElement(block));
        }

        tocItems = buildTocItems(headings);
        byId.clear();
        (function index(items) {
            items.forEach((item) => {
                byId.set(item.id, item);
                index(item.children);
            });
        })(tocItems);

        tocBox.hidden = !tocItems.length;
        if (tocItems.length) {
            toc = createToc(tocItems);
            tocEl.replaceChildren(toc.el);
        }

        route();
    }

    async function loadReadme() {
        try {
            render(await fetchReadmeMarkdown());
        } catch (err) {
            contentEl.innerHTML = `
        <p class="error">
          Couldn't load the README from GitHub right now.<br>
          <small>${escapeHtml(err.message)}</small><br>
          <button type="button" id="retry">Try again</button>
        </p>`;
            $("retry").addEventListener("click", loadReadme);
        }
    }

    loadReadme();
})();