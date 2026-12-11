const layouts = new Set(['index', 'blog-index', 'blog', 'paper']);
const chinesePrefix = 'zh-cn/';
const hasChineseVersion = page => layouts.has(page.layout) || page.title === 'Publications';

function normalizedPath(path) {
    return String(path || '').replace(/^\/+/, '').replace(/(?:^|\/)index\.html$/, '').replace(/\/+$/, '');
}

function originalPath(path) {
    const normalized = normalizedPath(path);
    return normalized === 'zh-cn' ? '' : normalized.replace(/^zh-cn\//, '');
}

function chinesePath(path) {
    return chinesePrefix + String(path || '').replace(/^\/+/, '');
}

// Generate a Chinese page shell where there is no authored Chinese page.
// Hexo's i18n module handles UI strings for both authored and fallback routes.
hexo.extend.generator.register('chinese', function (locals) {
    const pages = [...locals.pages.toArray(), ...locals.posts.toArray()];
    const existingPaths = new Set(pages.map(page => normalizedPath(page.path)));
    return pages.filter(page => hasChineseVersion(page) &&
        !/^\/?zh-cn(?:\/|$)/.test(page.path) &&
        !existingPaths.has(normalizedPath(chinesePath(page.path))))
        .map(page => {
            const path = chinesePath(page.path);
            return {
                path,
                layout: page.layout,
                data: {
                    ...page,
                    path,
                    lang: 'zh-CN',
                    contentLanguage: ['blog', 'paper'].includes(page.layout) ? 'en' : 'zh-CN'
                }
            };
        });
});

hexo.extend.helper.register('has_chinese_version', hasChineseVersion);
hexo.extend.helper.register('original_path', originalPath);

hexo.extend.helper.register('localized_data', function (name) {
    return this.site.data[name + '/' + this.page.lang] ?? this.site.data[name + '/en'];
});

hexo.extend.helper.register('chinese_blog_copy', function (post) {
    if (this.page.lang !== 'zh-CN') return null;
    const target = normalizedPath(chinesePath(post.path));
    return this.site.pages.toArray().find(page =>
        page.layout === 'blog' && normalizedPath(page.path) === target);
});

// The publication plugin and resource metadata provide short English labels.
hexo.extend.helper.register('control_label', function (label) {
    const key = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_$/, '');
    const text = this.__(key);
    return text === key ? label : text;
});

hexo.extend.helper.register('localized_url', function (path, language = this.page.lang) {
    const original = originalPath(path);
    const prefix = language === 'zh-CN' ? '/zh-cn/' : '/';
    return this.url_for(prefix + (original ? original + '/' : ''));
});

hexo.extend.helper.register('localized_html', function (html) {
    return html.replace(/href="(\/posts\/[^"]+)"/g, (_, path) => 'href="' + this.localized_url(path) + '"');
});

hexo.extend.helper.register('localized_date', function (value, format) {
    if (this.page.lang !== 'zh-CN') return this.date(value, format);
    const chinese = format === 'YYYY' ? 'YYYY 年' : format === 'MMM YYYY' ? 'YYYY 年 M 月' : 'YYYY 年 M 月 D 日';
    return this.date(value, chinese);
});
