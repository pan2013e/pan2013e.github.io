---
title: How this blog is formatted
date: 2026-12-11 10:00:00
layout: blog
description: A reference post showing margin headings, footnotes, code and tables. Lives in _drafts, so it is never published.
tags:
  - blog
  - meta
---

This post is a formatting reference. It sits in `source/_drafts/`, which Hexo
skips at build time; preview it with `npx hexo server --draft`. Start a real
post with `npx hexo new blog "Title"`.

<!-- more -->

## Margin headings

Second-level headings are lifted into the left margin on wide screens, the same
way section labels work on the home page. Third-level headings stay in the body.

### A subsection

Body text keeps a reading measure of roughly 70 characters a line.[^1]

## Code

```python
def pass_at_k(n: int, c: int, k: int) -> float:
    """Unbiased pass@k estimator."""
    if n - c < k:
        return 1.0
    from math import comb
    return 1.0 - comb(n - c, k) / comb(n, k)
```

## Tables

| Setting | Value |
|---|---|
| Layout | `blog` |
| Excerpt | text above `<!-- more -->` |
| Listing blurb | `description` front matter |

[^1]: Footnotes move into the margin next to the paragraph that cites them.
