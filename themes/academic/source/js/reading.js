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

    const clipboardStatus = document.querySelector('.clipboard-status');
    document.querySelectorAll('[data-copy-bibtex]').forEach(button => {
        const label = button.textContent;
        let reset;
        button.addEventListener('click', async () => {
            const text = button.getAttribute('data-clipboard-text');
            let copied = false;
            try {
                await navigator.clipboard.writeText(text);
                copied = true;
            } catch {
                // An HTTP preview may not expose the Clipboard API.
                const field = document.createElement('textarea');
                field.className = 'clipboard-status';
                field.value = text;
                document.body.append(field);
                field.select();
                try { copied = document.execCommand('copy'); } catch {}
                field.remove();
                button.focus({ preventScroll: true });
            }

            const message = copied ? button.dataset.copySuccess : button.dataset.copyFailure;
            button.textContent = message;
            if (clipboardStatus) clipboardStatus.textContent = message;
            clearTimeout(reset);
            reset = setTimeout(() => {
                button.textContent = label;
                if (clipboardStatus?.textContent === message) clipboardStatus.textContent = '';
            }, 1800);
        });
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
