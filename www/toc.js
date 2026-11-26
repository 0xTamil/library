const REPO = {
    owner: "nira-community",
    repo: "awesome-low-level",
    branch: "main",
    name: "Awesome Low-Level",
};

const MAX_TOC_LEVEL = 6;

const RAW_BASE = `https://raw.githubusercontent.com/${REPO.owner}/${REPO.repo}/${REPO.branch}/`;
const BLOB_BASE = `https://github.com/${REPO.owner}/${REPO.repo}/blob/${REPO.branch}/`;
const REPO_URL = `https://github.com/${REPO.owner}/${REPO.repo}`;

async function fetchReadmeMarkdown() {
    const res = await fetch(`${RAW_BASE}README.md?_=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
    return res.text();
}

function slugifyHeading(text, seen) {
    const base = text.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-") || "section";
    let slug = base;
    for (let i = 1; seen.has(slug); i++) slug = `${base}-${i}`;
    seen.add(slug);
    return slug;
}

const cleanTocText = (text) => text.replace(/^\d+(\.\d+)*\.?\s*/, "").replace(/\s*[?!]+\s*$/, "").trim();

function buildTocItems(headings, maxLevel = MAX_TOC_LEVEL) {
    const root = { level: 0, children: [] };
    const stack = [root];

    headings
        .filter((h) => Number(h.tagName[1]) <= maxLevel)
        .slice(1)
        .forEach((h) => {
            const level = Number(h.tagName[1]);
            while (stack.at(-1).level >= level) stack.pop();
            const parent = stack.at(-1);
            const item = {
                id: h.id,
                text: cleanTocText(h.textContent),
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

const CHEVRON_SVG =
    '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">' +
    '<path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function createToc(items) {
    const autoExpanded = new Set();
    let uid = 0;

    const parentNode = (li) => li.parentElement.closest(".toc-node");

    function setExpanded(li, open) {
        const btn = li.querySelector(":scope > .toc-row > .toc-toggle");
        if (!btn) return;
        li.classList.toggle("expanded", open);
        btn.setAttribute("aria-expanded", String(open));
        li.lastElementChild.hidden = !open;
    }

    function userToggle(li, open = !li.classList.contains("expanded")) {
        autoExpanded.delete(li);
        setExpanded(li, open);
    }

    function buildList(list) {
        const ul = document.createElement("ul");

        for (const item of list) {
            const li = document.createElement("li");
            li.className = "toc-node";

            const row = document.createElement("div");
            row.className = "toc-row";

            const a = document.createElement("a");
            a.href = `#${item.id}`;
            a.textContent = item.text;
            a.dataset.target = item.id;

            if (item.children.length) {
                const subId = `toc-sub-${++uid}`;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "toc-toggle";
                btn.innerHTML = CHEVRON_SVG;
                btn.setAttribute("aria-controls", subId);
                btn.setAttribute("aria-label", `Toggle ${item.text} subsections`);
                btn.addEventListener("click", () => userToggle(li));
                row.append(btn, a);

                const sub = buildList(item.children);
                sub.className = "toc-children";
                sub.id = subId;
                li.classList.add("has-children");
                li.append(row, sub);
                setExpanded(li, false);
            } else {
                const spacer = document.createElement("span");
                spacer.className = "toc-spacer";
                row.append(spacer, a);
                li.append(row);
            }

            ul.append(li);
        }

        return ul;
    }

    const root = buildList(items);

    root.addEventListener("keydown", (e) => {
        const li = e.target.closest(".toc-node");
        if (!li) return;
        const expanded = li.classList.contains("expanded");

        if (e.key === "ArrowRight" && li.classList.contains("has-children")) {
            userToggle(li, true);
        } else if (e.key === "ArrowLeft" && expanded) {
            userToggle(li, false);
        } else if (e.key === "ArrowLeft") {
            parentNode(li)?.querySelector(":scope > .toc-row > a")?.focus();
        } else {
            return;
        }
        e.preventDefault();
    });

    function setCurrent(id) {
        root.querySelector("a.current")?.removeAttribute("aria-current");
        root.querySelector("a.current")?.classList.remove("current");
        root.querySelectorAll(".has-current").forEach((li) => li.classList.remove("has-current"));

        const a = id ? root.querySelector(`a[data-target="${CSS.escape(id)}"]`) : null;
        const ancestors = new Set();
        for (let li = a && parentNode(a.closest(".toc-node")); li; li = parentNode(li)) ancestors.add(li);

        for (const li of autoExpanded) {
            if (!ancestors.has(li)) {
                setExpanded(li, false);
                autoExpanded.delete(li);
            }
        }
        if (!a) return;

        a.classList.add("current");
        a.setAttribute("aria-current", "page");
        for (const li of ancestors) {
            li.classList.add("has-current");
            if (!li.classList.contains("expanded")) {
                setExpanded(li, true);
                autoExpanded.add(li);
            }
        }
    }

    function expandAll(open) {
        root.querySelectorAll(".has-children").forEach((li) => setExpanded(li, open));
        autoExpanded.clear();
    }

    return { el: root, setCurrent, expandAll };
}