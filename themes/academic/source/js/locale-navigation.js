(function () {
    const pendingKey = 'portfolio-locale-position';
    let currentPath = location.pathname;
    let switching = false;

    function capturePosition() {
        let anchor;
        for (const heading of document.querySelectorAll('.page :is(h1, h2, h3)[id]')) {
            const top = heading.getBoundingClientRect().top;
            if (top <= 145) anchor = { id: heading.id, top };
        }
        return { top: window.scrollY, anchor };
    }

    function restorePosition(position) {
        if (!position) return;
        const anchor = position.anchor && document.getElementById(position.anchor.id);
        const top = anchor ? window.scrollY + anchor.getBoundingClientRect().top - position.anchor.top : position.top;
        window.scrollTo({ top, behavior: 'instant' });
    }

    function navigateNormally(url, position) {
        try { sessionStorage.setItem(pendingKey, JSON.stringify({ path: url.pathname, position })); } catch {}
        location.assign(url.href);
    }

    try {
        const pending = JSON.parse(sessionStorage.getItem(pendingKey));
        if (pending?.path === location.pathname) {
            sessionStorage.removeItem(pendingKey);
            window.addEventListener('load', () => restorePosition(pending.position), { once: true });
        }
    } catch {}

    async function showLocale(url, position, fromHistory) {
        if (switching) return;
        switching = true;
        try {
            const response = await fetch(url.href);
            if (!response.ok) throw new Error('Locale page unavailable');
            const incoming = new DOMParser().parseFromString(await response.text(), 'text/html');
            const nextPage = incoming.querySelector('.page');
            const currentPage = document.querySelector('.page');
            // The publication plugin registers document-wide handlers without a
            // teardown API. Reload that page with its scroll and filter state.
            if (!nextPage || !currentPage || currentPage.querySelector('[data-pjax]') ||
                nextPage.querySelector('[data-pjax]')) {
                navigateNormally(url, position);
                return;
            }

            const disclosures = [...currentPage.querySelectorAll('.blog-toc details, .paper-tldr')];
            nextPage.querySelectorAll('.blog-toc details, .paper-tldr').forEach((detail, index) => {
                if (disclosures[index]) detail.open = disclosures[index].open;
            });

            if (!fromHistory) {
                history.replaceState({ ...history.state, portfolioLocale: true, position }, '');
                history.pushState({ portfolioLocale: true, position }, '', url.href);
            }
            currentPath = url.pathname;
            window.portfolioPageController.abort();
            window.portfolioPageController = new AbortController();
            document.documentElement.lang = incoming.documentElement.lang;
            document.title = incoming.title;
            for (const selector of ['link[rel="canonical"]', 'link[hreflang]', 'meta[name="description"]']) {
                document.head.querySelectorAll(selector).forEach(node => node.remove());
                for (const node of incoming.head.querySelectorAll(selector)) document.head.append(node);
            }
            currentPage.replaceWith(nextPage);
            restorePosition(position);

            for (const inertScript of nextPage.querySelectorAll('script[src]')) {
                await new Promise((resolve, reject) => {
                    const script = document.createElement('script');
                    script.src = inertScript.getAttribute('src');
                    script.onload = resolve;
                    script.onerror = reject;
                    inertScript.replaceWith(script);
                });
            }
            nextPage.querySelector('.locale-menu summary')?.focus({ preventScroll: true });
        } catch {
            navigateNormally(url, position);
        } finally {
            switching = false;
        }
    }

    document.addEventListener('click', event => {
        const link = event.target.closest('[data-locale-choice]');
        if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        try { localStorage.setItem('site-language', link.getAttribute('data-locale-choice')); } catch {}
        const url = new URL(link.href);
        url.search = location.search;
        url.hash = location.hash;
        if (url.pathname === location.pathname) {
            event.preventDefault();
            link.closest('details').open = false;
            return;
        }
        if (url.origin !== location.origin) return;
        event.preventDefault();
        showLocale(url, capturePosition(), false);
    });

    window.addEventListener('popstate', event => {
        if (!event.state?.portfolioLocale || location.pathname === currentPath) return;
        showLocale(new URL(location.href), event.state.position, true);
    });
})();
