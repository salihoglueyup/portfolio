[Türkçe](README.md) · **English**

# Eyüp Zeki Salihoğlu · Portfolio

[![Checks](https://github.com/salihoglueyup/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/salihoglueyup/portfolio/actions/workflows/ci.yml)

My personal site as an AI Systems Analyst and Full-Stack Developer. It is built so a prospective client can see who I am, what I do and how to reach me before we ever talk. The site is available in Turkish and English.

![Home page: a technical drawing of the letters EZS, name, short facts and the GitHub contribution graph](docs/gorseller/ana-sayfa.webp)

## What is in it

- **Home:** an opening with a technical drawing and GitHub contributions, about me, projects, services, how I work, experience, education, technologies, posts, FAQ, contact
- **Projects:** a list filtered by tag and a page for each project
- **About:** experience, education, certificates, volunteering
- **For search engines and AI tools:** `sitemap.xml`, `robots.txt`, `llms.txt`, Schema.org Person
- **Accessibility:** keyboard navigation, respects reduced motion, responsive

## Stack

Next.js (App Router, Cache Components) · React · TypeScript · Tailwind CSS · MDX. Almost all animation is plain CSS. The layout is inspired by [chanhdai.com](https://chanhdai.com).

## Running it

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

Before pushing:

```bash
npm run lint
npm test
npm run build
```

## Layout

```
app/              routes and SEO files
components/       layout, sections, ui
content/projeler/ one .mdx file per project
lib/data/         profile, services, process, resume
docs/             documentation (Turkish)
```

## Rights

© Eyüp Zeki Salihoğlu. All rights reserved. You may read the code; copying or republishing it requires permission. See [LICENSE](LICENSE).
