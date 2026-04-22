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

- [ ] Confirm project name, site title, and short mission statement
- [ ] Confirm visual direction and references for UI style
- [ ] Initialize Astro project
- [ ] Configure GitHub Pages compatibility
- [ ] Set up base layout, typography, color tokens, and global styles

### Phase 2: Content System

- [ ] Create Astro content collections for posts and videos
- [ ] Define frontmatter schemas
- [ ] Add sample Vietnamese content entries
- [ ] Create shared content utilities for listing, sorting, and featured selection

### Phase 3: Core Pages

- [ ] Build homepage
- [ ] Build blog listing page
- [ ] Build blog detail template
- [ ] Build video listing page
- [ ] Build video detail template
- [ ] Build About page
- [ ] Build 404 page

### Phase 4: Design Polish

- [ ] Refine responsive layout for mobile and desktop
- [ ] Improve typography and spacing rhythm
- [ ] Add tasteful animations and transitions
- [ ] Polish cards, navigation, and page sections
- [ ] Ensure UI quality feels premium rather than template-based

### Phase 5: SEO and Quality

- [ ] Add page metadata and Open Graph support
- [ ] Generate sitemap
- [ ] Add favicon and social sharing assets
- [ ] Review accessibility basics
- [ ] Check Lighthouse performance and UX

### Phase 6: Deployment

- [ ] Create GitHub Actions workflow for build and deploy
- [ ] Configure GitHub Pages publishing
- [ ] Validate production build
- [ ] Test deployed site

### Phase 7: Content Workflow

- [ ] Document how to add a blog post
- [ ] Document how to add a video story
- [ ] Document image and thumbnail conventions
- [ ] Document editorial checklist
- [ ] Decide whether Decap CMS is needed later

## Decision Log

### Confirmed Decisions

- [x] Primary language is Vietnamese
- [x] Hosting target is GitHub Pages
- [x] Video hosting target is YouTube
- [x] No database is required
- [x] Operating cost should remain free

### Pending Decisions

- [ ] Final site name
- [ ] Domain choice
- [ ] Final font pairing
- [ ] Final color palette
- [ ] Whether to add CMS in phase 2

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
