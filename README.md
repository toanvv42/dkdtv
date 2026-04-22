# DKDTV

Vietnamese miracle stories website built with Astro and deployed on GitHub Pages.

## Stack

- Astro
- GitHub Pages
- GitHub Actions
- Markdown content collections
- YouTube embeds for video stories

## Local development

Install dependencies with your preferred `sfw` wrapper:

```bash
sfw npm install
```

Run the site:

```bash
npm run dev
```

Build the site:

```bash
npm run build
```

## Content structure

- `src/content/posts/`: blog posts
- `src/content/videos/`: video stories
- `src/content/authors/`: author profiles

## Deployment

Push to `main` and GitHub Actions will build and deploy the static site to GitHub Pages.

## Contributor docs

- [Content Guide](./docs/content-guide.md)
- [Editorial Checklist](./docs/editorial-checklist.md)
