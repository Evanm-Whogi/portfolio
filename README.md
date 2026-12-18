# Portfolio

Source code for my personal portfolio and blog, live at **[chit.sh](https://chit.sh)**.

The site presents my work experience, featured projects and technical stack, plus a blog written in Markdown.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) with `@tailwindcss/typography` |
| Content | Markdown via [gray-matter](https://github.com/jonschlinkert/gray-matter) and [remark](https://github.com/remarkjs/remark) |
| Icons | [Iconify](https://iconify.design/) |
| Deployment | Docker / Docker Compose |

## Features

- Responsive layout with light and dark themes
- Sections for work experience, featured projects and tech stack
- File-based blog: no database or CMS, posts are Markdown files in the repository
- Contact form that delivers over SMTP
- SEO metadata and Open Graph previews

## Getting Started

### Prerequisites

- Node.js 26.15.1 or later

### Local development

```bash
git clone https://github.com/WhogiTheRaccoon/portfolio.git
cd portfolio
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Build for production |
| `npm start` | Serve the production build |
| `npm run typecheck` | Type-check the project |

## Writing Blog Posts

Add a Markdown file to `src/data/blogs/`. The filename becomes the post's URL slug (`/blog/<filename>`).

```markdown
---
title: "Post Title"
description: "A short summary shown in listings."
date: "April 22, 2025"
ttr: "5"          # estimated reading time in minutes
wordCount: 200
author: "Whogi"
---

Post content goes here.
```

## Deployment

The project ships with a `Dockerfile` and `docker-compose.yml`. To build and run the production container:

```bash
docker compose up -d --build
```

The container serves the site on port 80.

### Contact form

The contact form sends mail over SMTP. Set these in `.env` (Docker Compose passes them to the container):

| Variable | Description |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | Optional, defaults to `587` (`465` uses implicit TLS) |
| `SMTP_USER` / `SMTP_PASS` | SMTP credentials |
| `CONTACT_TO_EMAIL` | Address that receives messages |
| `CONTACT_FROM_EMAIL` | Sender address the SMTP server allows |

Without them the form shows a "not configured" message instead of sending.

## Project Structure

```
src/
├── app/          # Routes: home, blog, error and 404 pages
├── components/   # Page sections, layout, theme and UI components
├── data/blogs/   # Blog posts in Markdown
└── lib/          # Post loading and Markdown processing
```
