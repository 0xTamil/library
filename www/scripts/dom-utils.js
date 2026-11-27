const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
};

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

export const isHeading = (node) => /^H[1-6]$/.test(node.tagName);

export const headingLevel = (heading) => Number(heading.tagName[1]);

/**
 * Collects `start` and the following siblings until `shouldStop(node)` is true.
 */
export function collectSiblings(start, shouldStop) {
    const nodes = [];
    let node = start;
    while (node && !shouldStop(node)) {
        nodes.push(node);
        node = node.nextElementSibling;
    }
    return nodes;
}