const { defaultTreeAdapter, parseFragment, serialize } = require('parse5');

function paperResources(paper) {
    const links = [];
    if (paper.pdf) links.push({ name: 'PDF', url: paper.pdf });
    if (paper.code) links.push({ name: 'Code', url: paper.code });
    return links.concat(paper.extra_links || []);
}

hexo.extend.helper.register('paper_resources', paperResources);

function attribute(node, name) {
    return node.attrs?.find(attr => attr.name === name);
}

function hasClass(node, name) {
    return attribute(node, 'class')?.value.split(/\s+/).includes(name);
}

function* publicationEntries(node) {
    if (hasClass(node, 'pub-block')) {
        yield node;
        return;
    }
    for (const child of node.childNodes || []) yield* publicationEntries(child);
}

hexo.extend.helper.register('publication_index', function (html) {
    const document = parseFragment(html);
    const normalizePath = (url) => url.replace(/(?:\/index\.html|\/+)$/, '');
    const papers = new Map(this.site.posts.filter(post => post.layout === 'paper').toArray()
        .map(post => [normalizePath('/' + post.path), post]));

    // The plugin uses the first BibTeX link as the title link. Match it to the
    // paper post so resource links stay in front matter and work without JS.
    for (const entry of publicationEntries(document)) {
        const title = entry.childNodes.find(node => hasClass(node, 'pub-title'));
        const anchor = title?.childNodes.find(node => node.tagName === 'a');
        const href = anchor && attribute(anchor, 'href');
        const paper = href && papers.get(normalizePath(href.value));
        const actions = entry.childNodes.find(node => hasClass(node, 'pub-links'));
        if (!actions) continue;

        for (const control of actions.childNodes) {
            const isBibTeX = hasClass(control, 'pub-link-bibtex');
            if (!isBibTeX && !hasClass(control, 'pub-link-abstract')) continue;
            control.tagName = control.nodeName = 'button';
            control.attrs.push({ name: 'type', value: 'button' });
            attribute(control, 'class').value += ' resource-link resource-utility';
            control.childNodes = [];
            defaultTreeAdapter.insertText(control, isBibTeX ? 'BibTeX' : 'Abstract');
        }
        if (!paper) continue;

        actions.childNodes = actions.childNodes.filter(node => attribute(node, 'href')?.value !== href.value);
        href.value = this.url_for(paper.path);
        anchor.attrs = anchor.attrs.filter(attr => attr.name !== 'target');
        const resources = parseFragment(this.partial('_partial/resource-links', {
            links: [{ name: 'Paper', url: paper.path }].concat(paperResources(paper))
        }));
        for (const node of resources.childNodes) node.parentNode = actions;
        actions.childNodes.unshift(...resources.childNodes);
    }

    return serialize(document);
});
