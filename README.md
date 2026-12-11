<div align="center">

<img src="docs/screenshots/banner.png" alt="sqlTechHead — Data, debunked." width="100%" />

# sqlTechHead

**Data, debunked.**<br/>
Illustrated explanations of how databases and data platforms work under the hood.

[![Deploy](https://github.com/sqltechhead/sqltechhead.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/sqltechhead/sqltechhead.github.io/actions/workflows/deploy.yml)
[![Read the blog](https://img.shields.io/badge/read-sqltechhead.github.io-ffc857?labelColor=15182b)](https://sqltechhead.github.io)
[![Astro](https://img.shields.io/badge/Astro-7-ff5d01?logo=astro&logoColor=white&labelColor=15182b)](https://astro.build)
![Posts](https://img.shields.io/badge/posts-36-86e3c4?labelColor=15182b)
[![RSS](https://img.shields.io/badge/RSS-subscribe-ffaa6b?logo=rss&logoColor=white&labelColor=15182b)](https://sqltechhead.github.io/feed.xml)

[**Start reading →**](https://sqltechhead.github.io)

</div>

---

## 👀 A quick tour

<table>
  <tr>
    <td width="72%"><img src="docs/screenshots/home.png" alt="Home page" /></td>
    <td width="28%"><img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Home: a SQL terminal that types out the latest posts, the series and taped-on post cards</sub></td>
    <td align="center"><sub>The same page on a phone</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/post.png" alt="A post in the ClickHouse series" /></td>
    <td><img src="docs/screenshots/post-mobile.png" alt="A post on a phone" /></td>
  </tr>
  <tr>
    <td align="center"><sub>A post, with its place in the series and links to the next and previous parts</sub></td>
    <td align="center"><sub>Posts on a phone</sub></td>
  </tr>
</table>

## 📚 Series

| | Series | Posts | Covers |
|:-:|--------|:-----:|--------|
| 🟨 | **ClickHouse** | 6 | Storage, indexing, projections, materialized views, joins and data management |
| 🟦 | **CosmosDB** | 7 | Partitioning, request units, consistency levels and schema design |
| 🟥 | **SQL Server** | 6 | Isolation levels, execution internals, join operators, paging and columnstore |
| 🟩 | **BigQuery** | 5 | Tables, routines, partitioned tables and query processing |
| 🟪 | **Python** | 6 | Syntax, data types, functions and source control |
| 🟧 | **Databricks** | 4 | Terraform, the REST API and Azure DevOps job matrices |

Plus one-off posts on MongoDB replica sets and Postman.

## ✨ What's on the site

| Feature | Where |
|---------|-------|
| ⌨️ Animated SQL hero | The home page terminal types a query, then the latest posts drop in as results |
| ✏️ Hand-drawn diagrams | `/series/sql-server/`: the index-seek diagram (press **Trace the lookup**); `/series/databricks/`: the bronze → silver → gold doodle |
| 📌 Taped-on post cards | Latest posts on the home page lift and tilt on hover |
| 〰️ Squiggly links and highlighter | Links in posts go wavy on hover; `<mark>text</mark>` in a post is highlighted as it scrolls into view |
| 📊 Reading progress | Posts show a progress bar and a "rows scanned" pill |
| 🧪 Interactive explainers | Join visualiser (Nested Loop and Merge Join posts), granule skipper (Indexing in ClickHouse), lock escalation meter (Paging Techniques). Embed one in any post with `<div class="widget" data-widget="joins"></div>` (`joins`, `granules` or `locks`) |
| ✍️ Self-drawing diagrams | Any `<svg data-sketch>` draws itself in as it scrolls into view |
| 📋 Copy buttons | Every code block in a post gets a Copy button that flips to `COMMIT; ✓` |
| 🔎 Search that "thinks" | `/search/` shows an Index Seek or Table Scan plan line as you type |
| 🕳️ 404 page | Types a query for the missing page, returns 0 rows and suggests close matches |
| 🥚 Easter eggs | Click the logo on the home page, or type the Konami code (↑↑↓↓←→←→BA) anywhere |
| ▶️ Runnable SQL | `<div class="widget" data-widget="sql" data-setup="CREATE TABLE …">SELECT …</div>` runs DuckDB in the reader's browser (Paging Techniques has one) |
| 🧪 More explainers | `partitions` (Cosmos DB partition key picker) and `isolation` (two-session isolation level simulator) widgets |
| ✅ Reading progress per series | Posts are ticked off as you finish them; series cards show "3 of 6 read" (stored in your browser only) |
| 💬 Comments | giscus (GitHub Discussions), switched on by filling in `SITE.giscus` in `src/lib/site.ts` |
| 🕒 Now page | `/now/`: what I'm working on and what I use (`src/pages/now.astro`) |
| 📖 Series navigation | Every post shows its part number, the whole series and next/previous links |
| 🔍 Search | `/search/` searches titles, topics and post text |
| 🏷️ Topics | `/categories/` and `/tags/` |
| 🗂️ Archive | `/archives/` lists every post by year |
| 📡 RSS | `/feed.xml` (same address as the old site) |
| 🗺️ Sitemap | `/sitemap-index.xml` |
| 💬 Callouts | Tip, note, warning and danger boxes |
| ➗ Maths | `$$ … $$` is rendered with KaTeX |

All the old URLs still work. Post pages are at `/posts/<FileName>/`, exactly as they were on Jekyll.

## 🚀 Running locally

1. Install [Node.js 22](https://nodejs.org/).
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the dev server:

   ```bash
   npm run dev        # → http://localhost:4321
   ```

4. Build and preview the production site:

   ```bash
   npm run build      # outputs to dist/
   npm run preview
   ```

## ✏️ Writing a post

1. Add a Markdown file to `src/content/posts/<Topic>/`, named `YYYY-MM-DD-FileName.md`. The `FileName` part becomes the URL: `/posts/FileName/`.
2. Put images in `public/assets/images/` and link them as `/assets/images/name.png`.
3. Open a pull request. The **PR build check** builds the site and checks that every post was built.

```yaml
---
title: Projections in Clickhouse
date: 2025-09-26 13:30:00 +0000
categories: [Clickhouse, Internals]   # the categories decide which series it joins
tags: [clickhouse]                    # optional
part: 3                               # optional: order within a series when dates match
description: One line for search engines and the RSS feed.   # optional
---
```

Callouts use the same syntax as before:

```markdown
> Make sure you remember to select the same virtual network.
{: .prompt-tip }
```

`.prompt-tip`, `.prompt-info`, `.prompt-warning` and `.prompt-danger` are all supported.

| To change… | Edit |
|------------|------|
| Which categories make up each series, and their colours | `src/lib/series.ts` |
| Site title, description, GitHub link, analytics | `src/lib/site.ts` |
| Home page | `src/pages/index.astro` |
| Post page layout | `src/pages/posts/[slug].astro` |
| The hand-drawn diagrams | `src/components/IndexSeekDiagram.astro`, `src/components/MedallionDoodle.astro` |
| Animations (hero, cards, reading progress, highlighter) | `src/components/SqlHero.astro`, `PostCard.astro`, `ReadingProgress.astro`, `Highlighter.astro` |
| Interactive explainers in posts | `src/components/Widgets.astro` |
| Easter eggs, self-drawing diagrams, copy buttons | `src/components/FunStuff.astro` |
| Colours, fonts and post styling | `src/styles/global.css` |
| About page (bio, skills, job history) | `src/pages/about.astro` |

## 🧱 Under the hood

| Layer | Tool |
|-------|------|
| Framework | [Astro 7](https://astro.build), with content collections |
| Fonts | Shantell Sans (headings) and Atkinson Hyperlegible (body), self-hosted via Fontsource |
| Code highlighting | Shiki, Tokyo Night theme |
| Maths | remark-math and KaTeX |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions: build check on every PR, deploy on every push to `master` |
| Analytics | Google Analytics 4 |

```text
.
├── src/
│   ├── content/posts/<Topic>/   # the posts (Markdown)
│   ├── components/              # header, footer, diagram, cards, lists
│   ├── layouts/                 # Base and Page layouts
│   ├── lib/                     # site settings, series, post helpers
│   ├── pages/                   # home, posts, series, archive, topics, search, about, RSS
│   ├── plugins/                 # remark plugin for callouts
│   └── styles/global.css
├── public/assets/images/        # post images
├── docs/screenshots/            # README images (not published)
└── .github/workflows/           # deploy, PR build check, screenshots
```

> [!NOTE]
> The screenshots above come from the real build. To refresh them, run **Actions → Update README screenshots**, or add the `screenshots` label to a pull request.

---

<div align="center">
<sub>© Daniel Connolly</sub>
</div>
