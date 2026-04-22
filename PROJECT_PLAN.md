# Miracle Stories Website Plan

## Project Summary

Build a simple, elegant, beautiful Vietnamese website to share miracle stories through blog posts and videos. The site should feel world-class in UI/UX while remaining operationally simple and free to run.

The platform should:

- Use a static-site architecture
- Be hosted on GitHub Pages
- Use YouTube for video hosting and embedding
- Avoid a database
- Support content updates by more than one person
- Use GitHub Actions for build and deployment
- Keep operating costs at zero or near zero

## Primary Goals

- Publish miracle stories as written articles and video-based testimonies
- Deliver a refined Vietnamese reading and viewing experience
- Make content editing simple enough for non-developers over time
- Keep the system maintainable and low-risk
- Ensure strong performance, SEO, and mobile usability

## Constraints

- Language: Vietnamese
- Hosting: GitHub Pages
- Video hosting: YouTube
- Cost target: free
- No database
- Prefer low operational complexity

## Recommended Stack

### Core Platform

- Framework: Astro
- Hosting: GitHub Pages
- CI/CD: GitHub Actions
- Content format: Markdown with frontmatter
- Video source: YouTube embeds

### Why This Stack

- Astro is well-suited for fast static sites with strong SEO and design flexibility.
- GitHub Pages is free and stable for static hosting.
- GitHub Actions provides free automated build and deploy workflows for this scale.
- Markdown content keeps the site portable and easy to review in Git.
- YouTube handles video delivery globally at no hosting cost.

## Content Model

### Content Types

#### 1. Blog Post

Each post should support:

- `title`
- `slug`
- `summary`
- `coverImage`
- `publishedAt`
- `author`
- `tags`
- `featured`
- `draft`
- `body`

#### 2. Video Story

Each video entry should support:

- `title`
- `slug`
- `summary`
- `youtubeId`
- `thumbnail`
- `publishedAt`
- `speaker` or `author`
- `tags`
- `featured`
- `draft`
- `body`

#### 3. Authors

Optional structured metadata:

- `name`
- `slug`
- `avatar`
- `bio`

#### 4. Site Settings

Centralized config should include:

- Site title
- Site description
- Social share defaults
- Navigation items
- Contact links

## Information Architecture

### Core Pages

- Home
- Blog index
- Blog detail
- Video index
- Video detail
- About
- Submit Story or Contact
- 404 page

Implemented:

- Homepage at `/`
- Blog listing and detail routes at `/bai-viet`
- Video listing and detail routes at `/video`
- About page at `/gioi-thieu`
- Submit story page at `/gui-cau-chuyen`
- Custom `404` page

### Home Page Sections

- Hero section with mission statement
- Featured stories
- Featured videos
- Short introduction/about section
- CTA to explore more stories

## Design Direction

### Brand and Tone

The experience should feel:

- Quiet
- Trustworthy
- Reverent
- Elegant
- Editorial rather than corporate

### Visual Direction

- Warm neutral palette
- Generous whitespace
- High-quality typography
- Strong mobile readability
- Minimal but intentional motion
- Refined card layouts for articles and videos

### UI/UX Standards

- Fast page loads
- Excellent mobile layout
- Clear hierarchy and navigation
- Accessible color contrast
- Good reading rhythm for long-form content
- Clean embedded video presentation

## Collaboration and Content Workflow

### Phase 1 Workflow

Use GitHub directly:

- Content lives in Markdown files in the repository
- Contributors update content through branch + pull request
- GitHub Actions builds and deploys after merge to `main`

### Phase 2 Optional Workflow

If content editors need a friendlier UI:

- Add Decap CMS later
- Keep GitHub as the source of truth
- Continue avoiding a database

## Deployment Strategy

### Hosting

- Deploy static output to GitHub Pages

### Automation

GitHub Actions should:

- Install dependencies
- Build the Astro site
- Publish the generated site to GitHub Pages

## SEO and Performance Requirements

- Semantic HTML structure
- Good metadata and Open Graph tags
- Clean slugs
- Sitemap generation
- Fast image handling strategy
- Lightweight pages with minimal JavaScript

## Content Operations

### Submission Intake

For stories submitted by others, use a free external form instead of building backend infrastructure.

Recommended options:

- Google Forms
- Tally

### Editorial Process

- Receive story submission
- Review and edit for clarity and tone
- Convert into blog post or video entry
- Commit through GitHub workflow

## Repository Structure Proposal

```text
/
  src/
    components/
    layouts/
    pages/
    styles/
    content/
      posts/
      videos/
      authors/
    data/
  public/
    images/
    fonts/
  .github/
    workflows/
  docs/
```

## Execution Plan

### Phase 1: Foundation

- [x] Confirm project name, site title, and short mission statement
- [x] Confirm visual direction and references for UI style
- [x] Initialize Astro project
- [x] Configure GitHub Pages compatibility
- [x] Set up base layout, typography, color tokens, and global styles

### Phase 2: Content System

- [x] Create Astro content collections for posts and videos
- [x] Define frontmatter schemas
- [x] Add sample Vietnamese content entries
- [x] Create shared content utilities for listing, sorting, and featured selection

### Phase 3: Core Pages

- [x] Build homepage
- [x] Build blog listing page
- [x] Build blog detail template
- [x] Build video listing page
- [x] Build video detail template
- [x] Build About page
- [x] Build 404 page

### Phase 4: Design Polish

- [x] Refine responsive layout for mobile and desktop
- [x] Improve typography and spacing rhythm
- [x] Add tasteful animations and transitions
- [x] Polish cards, navigation, and page sections
- [x] Ensure UI quality feels premium rather than template-based

### Phase 5: SEO and Quality

- [x] Add page metadata and Open Graph support
- [x] Generate sitemap
- [x] Add favicon and social sharing assets
- [x] Review accessibility basics
- [x] Check Lighthouse performance and UX

### Phase 6: Deployment

- [x] Create GitHub Actions workflow for build and deploy
- [x] Configure GitHub Pages publishing
- [x] Validate production build
- [ ] Test deployed site

### Phase 7: Content Workflow

- [x] Document how to add a blog post
- [x] Document how to add a video story
- [x] Document image and thumbnail conventions
- [x] Document editorial checklist
- [x] Decide whether Decap CMS is needed later

## Decision Log

### Confirmed Decisions

- [x] Primary language is Vietnamese
- [x] Hosting target is GitHub Pages
- [x] Video hosting target is YouTube
- [x] No database is required
- [x] Operating cost should remain free

### Pending Decisions

- [x] Final site name
- [x] Domain choice
- [x] Final font pairing
- [x] Final color palette
- [x] Whether to add CMS in phase 2

Notes:

- Site title set to `Dau Ky Dieu Da Toi` with short label `DKDTV`
- Initial domain choice is the default GitHub Pages repo URL
- Font pairing set to `Cormorant Garamond` + `Instrument Sans`
- Color palette uses warm neutrals, parchment tones, and bronze accents
- Decap CMS deferred until contributors need a non-Git editing flow

## Definition of Done

The first release is done when:

- The site is deployed on GitHub Pages
- Vietnamese blog and video content can be added through Markdown files
- At least one polished homepage, one article page, and one video page are live
- Another contributor can update content through GitHub without needing a database
- The visual quality is clearly above a default template

## Working Notes for Codex

Codex should use this file as the source of truth for execution tracking.

Rules:

- Update checkboxes as work is completed
- Add short notes only when a decision changes or scope is clarified
- Keep the plan concise and execution-oriented
- Do not replace the architecture unless a strong reason is documented

Implementation notes:

- Astro site scaffolded and validated locally with `npm run build`
- GitHub Actions Pages workflow added at `.github/workflows/deploy.yml`
- Contributor docs added under `docs/`
- Local submit-story page and `robots.txt` added after initial scaffold
