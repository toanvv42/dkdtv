# Content Guide

## Add a blog post

1. Create a new Markdown file in `src/content/posts/`.
2. Use a kebab-case filename such as `cau-chuyen-moi.md`.
3. Add the required frontmatter:

```md
---
title: Tieu de bai viet
summary: Mo ta ngan cho danh sach bai viet va SEO.
publishedAt: 2026-04-22
coverImage: https://example.com/image.jpg
author: Ban Bien Tap
tags:
  - Chung dao
  - Chua lanh
featured: false
draft: false
---
Noi dung bai viet viet bang Markdown.
```

## Add a video story

1. Create a new Markdown file in `src/content/videos/`.
2. Use a kebab-case filename.
3. Add the required frontmatter:

```md
---
title: Tieu de video
summary: Mo ta ngan cho video.
publishedAt: 2026-04-22
youtubeId: dQw4w9WgXcQ
thumbnail: https://example.com/thumbnail.jpg
author: Ban Bien Tap
tags:
  - Video
  - Niem hy vong
featured: false
draft: false
---
Phan gioi thieu, boi canh, hoac ghi chu cho video.
```

## Image and thumbnail conventions

- Use bright, calm, editorial-style images.
- Prefer portrait or soft documentary photography over generic stock graphics.
- Keep thumbnails visually quiet and emotionally appropriate.
- Use high-resolution images with clear focal points.
- Avoid images with excessive text burned into the artwork.

## Publishing rules

- Set `draft: true` if the content should not appear on the live site.
- Set `featured: true` only for content that should appear on the homepage.
- Keep summaries short and specific.
