const chinese = require('../languages/zh-CN.json');
const layouts = new Set(['index', 'blog-index', 'blog', 'paper']);
const hasChineseVersion = page => layouts.has(page.layout) || page.title === 'Publications';

hexo.extend.generator.register('chinese', function (locals) {
    return [...locals.pages.toArray(), ...locals.posts.toArray()]
        .filter(hasChineseVersion)
        .map(page => {
            const path = 'zh-cn/' + page.path.replace(/^\/+/, '');
            return {path, layout: page.layout, data: {...page, path, originalPath: page.path, locale: 'zh-CN'}};
        });
});

hexo.extend.helper.register('has_chinese_version', hasChineseVersion);

hexo.extend.helper.register('t', function (text) {
    if (this.page.locale !== 'zh-CN') return text;
    return Object.hasOwn(chinese, text) ? chinese[text] : text;
});

hexo.extend.helper.register('localized_url', function (path, language = this.page.locale) {
    const original = String(path || '').replace(/^\/+/, '').replace(/^zh-cn\//, '');
    return this.url_for(language === 'zh-CN' ? '/zh-cn/' + original : '/' + original);
});

hexo.extend.helper.register('localized_html', function (html) {
    return html.replace(/href="(\/posts\/[^"]+)"/g, (_, path) => 'href="' + this.localized_url(path) + '"');
});
