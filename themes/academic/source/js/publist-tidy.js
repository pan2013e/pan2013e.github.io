/* hexo-next-publist hard-codes target="_blank" on every title, including the
   site's own paper pages. Opening an internal page in a new tab is a surprise;
   let same-site titles navigate normally. External links keep their tab. */
document.querySelectorAll('.pub-list .pub-title a[target="_blank"]').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '/' && href.charAt(1) !== '/') a.removeAttribute('target');
});
