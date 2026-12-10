<div align="center">

<img src="docs/readme-banner.png" alt="sqlTechHead — data, debunked" width="100%" />

# sqlTechHead

**Data, debunked.**<br/>
Notes from a DBA turned data engineer: query engines, cloud warehouses and the pipelines in between.

[![Deploy](https://github.com/sqltechhead/sqltechhead.github.io/actions/workflows/pages-deploy.yml/badge.svg)](https://github.com/sqltechhead/sqltechhead.github.io/actions/workflows/pages-deploy.yml)
[![Read the blog](https://img.shields.io/badge/read-sqltechhead.github.io-c8281e?logo=githubpages&logoColor=white)](https://sqltechhead.github.io)
[![Jekyll](https://img.shields.io/badge/Jekyll-Chirpy_5.6-1c1c1c?logo=jekyll&logoColor=white)](https://github.com/cotes2020/jekyll-theme-chirpy)
![Posts](https://img.shields.io/badge/posts-36-1f2a24)
[![RSS](https://img.shields.io/badge/RSS-subscribe-f7a41d?logo=rss&logoColor=white)](https://sqltechhead.github.io/feed.xml)

[**Start reading →**](https://sqltechhead.github.io)

</div>

---

## 🖨️ The series index

Posts are grouped into series and listed oldest-first, so each one reads from first install to the internals.

| Job | Series | Posts | Years | Start with |
|:---:|--------|:-----:|:-----:|------------|
| J01 | **ClickHouse** | 6 | 2025 | Storage in ClickHouse |
| J02 | **CosmosDB** | 7 | 2022 | Introduction To CosmosDB |
| J03 | **SQL Server** | 6 | 2020–23 | Isolation Levels |
| J04 | **BigQuery** | 5 | 2022–24 | Introduction To BigQuery |
| J05 | **Python** | 6 | 2022 | Python Getting Started |
| J06 | **Databricks & Azure DevOps** | 4 | 2023 | Introduction To Databricks |

Plus one-offs on MongoDB replica sets and Postman. The home page builds this table itself from the posts, so it never goes stale.

## ✨ The design

The site is styled as a **line-printer report**: green-bar fan-fold paper, tractor-feed edges, a typewriter face and red-pen notes in the margin.

| Element | What it is |
|---------|------------|
| 🟩 Green-bar paper | The home page is printed on alternating green and white bands, with sprocket holes down both edges |
| 🟥 Rubber stamps | "DEBUNKED" across the headline. Tip, note, warning and danger callouts are stamped in red |
| ✍️ Red pen | Handwritten notes in Caveat, like a DBA marking up a print-out |
| ⌨️ Typewriter keys | The "Latest output" list filters by series with `WHERE series =` keys |
| 🧾 Figures | Code blocks are boxed print-outs with a hard ink shadow |

| Typeface | Used for |
|----------|----------|
| [Anton](https://fonts.google.com/specimen/Anton) | Headlines |
| [Courier Prime](https://fonts.google.com/specimen/Courier+Prime) | Body text, tables and navigation |
| [Caveat](https://fonts.google.com/specimen/Caveat) | Red-pen notes |
| [Rubik Dirt](https://fonts.google.com/specimen/Rubik+Dirt) | Rubber stamps |

## 🚀 Running locally

1. Install Ruby 3.1+ and Bundler ([Jekyll install guide](https://jekyllrb.com/docs/installation/)).
2. Install the gems:

   ```bash
   bundle install
   ```

3. Start the dev server:

   ```bash
   bundle exec jekyll serve --livereload   # → http://127.0.0.1:4000
   ```

## ✏️ Writing a post

1. Add a Markdown file under `_posts/<Topic>/`, named `YYYY-MM-DD-Title.md`.
2. Put images in `assets/images/`.
3. Open a pull request. The **PR build check** builds the site before anything is merged.

```yaml
---
title: Projections in Clickhouse
date: 2025-09-26 13:30:00 +0000
layout: post
categories: [Clickhouse, Internals]   # the first mapped category picks the series
tags: [clickhouse]                    # optional
---
```

| To change… | Edit |
|------------|------|
| Which series a category belongs to | `_data/series.yml` |
| The home page intro, pen note and About card | front matter in `index.md` |
| The home page layout | `_layouts/report-home.html` |
| Colours, fonts and the printout styling | `assets/css/style.scss` |
| Site title, tagline, socials | `_config.yml` |

> [!TIP]
> Callouts use Chirpy's prompt syntax and are rendered as red stamps:
> `> Watch out for this.` followed by `{: .prompt-warning }`

## 🧱 Under the hood

| Layer | Tool |
|-------|------|
| Generator | [Jekyll](https://jekyllrb.com) |
| Theme | [Chirpy 5.6](https://github.com/cotes2020/jekyll-theme-chirpy), restyled with local overrides |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions: build check on every PR, build and deploy on every push to `master` |
| Analytics | Google Analytics 4 |

```text
.
├── _posts/<Topic>/            # the posts
├── _layouts/report-home.html  # the "printout" home page
├── _includes/series-of.html   # works out a post's series
├── _data/series.yml           # category → series map
├── _tabs/                     # About, Archives, Categories, Tags
├── assets/css/style.scss      # theme overrides
├── assets/images/             # post images
└── docs/                      # README assets (not published)
```

---

<div align="center">
<sub>*** END OF REPORT *** · © Daniel Connolly</sub>
</div>
