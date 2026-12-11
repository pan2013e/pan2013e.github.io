(function () {
    const backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;

    backToTop.classList.add('is-floating');
    const updateBackToTop = () => { backToTop.hidden = window.scrollY < 360; };
    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true, signal: window.portfolioPageController.signal });
    backToTop.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.scrollTo({ top: 0 });
        document.querySelector('.site-menu a')?.focus({ preventScroll: true });
    });

    // Publication filters reserve the fragment for their own state.
    document.querySelectorAll('.reading-wide .toc a[href^="#year-"]').forEach(link => {
        const heading = document.getElementById(link.hash.slice(1));
        const group = heading?.closest('section.year');
        if (!group) return;
        const item = link.closest('li');
        const update = () => { item.hidden = group.classList.contains('filter-hide'); };
        new MutationObserver(update).observe(group, { attributes: true, attributeFilter: ['class'] });
        update();
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            heading.scrollIntoView();
        });
    });
})();
