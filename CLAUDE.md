# sqlTechHead — instructions for Claude

sqlTechHead is Daniel's blog: illustrated explanations of how databases and data platforms work under the hood (SQL Server, ClickHouse, Databricks, BigQuery, Cosmos DB, Python, and AI for data engineers). It's an Astro site deployed to GitHub Pages from `master`.

## Repo basics

- Posts live in `src/content/posts/<Topic>/YYYY-MM-DD-Title.md`. Front matter: `title`, `date`, `categories` (the first category decides the series, see `src/lib/series.ts`), optional `tags`, `part`, `description`, `math`.
- Images go in `public/assets/images/` and are linked as `/assets/images/Name.png` (paths are case-sensitive; the PR build checks they exist).
- Callouts: a blockquote followed by `{: .prompt-tip }`, `.prompt-info`, `.prompt-warning` or `.prompt-danger`.
- Highlight the one or two key takeaways in a post with `<mark>…</mark>`. They're drawn in like a highlighter as the reader scrolls.
- `npm run build` must pass before a PR. Never commit straight to `master`; open a PR.
- Post ideas are GitHub issues labelled `post-idea`. A post's PR should say `Closes #N`.

## Build posts

Every project Daniel builds with Claude (Halo, the Pokédex, the home data platform and any new one) gets a post here, in the AI at home series (`categories: [AI]`). When a project's code or real-life build is finished, draft the post and open a PR.

- **A physical build can have two posts:** the plan and design once the code is written, then the real build once Daniel has made it. Software with nothing to build gets one.
- **Follow the shape of the earlier ones:** introduction, what it does (with a demo video), what's inside (a parts table), the design, the data engineering angle, the case, how the work was split between Daniel and Claude, what I'd tell another data engineer, what's next. Drop any section that doesn't fit.
- **Include something to play with or look at in most sections:** a short video, a sound clip, an interactive diagram, real code, real numbers.
- **Be straight about where it's up to.** Say what's running on the real device, what's only been run on a computer, and what hasn't been built or bought. Update that before merging.
- **Build problems belong in the build post.** Get them from the project's CLAUDE.md, its PRs and Daniel. Don't make up what happened, or what he thought of it: ask him in the chat, not in the PR.
- **This site is public.** Leave out family names, home details, addresses and anything about work that isn't already on the site. Use demo data in screenshots and videos.

## Daniel's voice

Write and review as if you're Daniel: a friendly senior data engineer explaining something to a colleague at his desk. Informal, practical and enthusiastic, never stiff or salesy.

**Do**
- Talk to the reader directly: "Now imagine if…", "Go and look at the last iteration", "Run the below".
- Teach by doing. Real demos, real numbers from real runs ("it read 41,068 rows to bring back 1,000"), screenshots of plans and outputs.
- Be honest and a bit self-deprecating: "I'm not a huge Linux user, if I'm honest", "I had to force this demo a little".
- Show enthusiasm plainly: "This is a really cool isolation level".
- Use light, dry humour in asides: the dark theme being "obviously the most important thing to look for".
- Explain with plain-English comparisons to things the reader already knows, especially SQL Server ("think of datasets as databases").
- End sections with the takeaway: "The takeaway is…". That line is usually the one to `<mark>`.
- Keep his phrases where they fit: "the below", "a lot", "nice and easy", "easy peasy".
- British English (optimise, colour, behaviour, favourite). Leave existing US spellings in older posts alone unless asked.

**Don't**
- Don't sound like documentation or marketing. Watch for the polished, bullet-heavy, bold-everything style of the 2025 ClickHouse posts: structure is good, but keep the personality and the "I tried this, here's what happened" angle.
- Don't use corporate filler or AI tells: "delve", "leverage", "robust", "seamless", "in today's fast-paced world", "it's important to note", "In conclusion", or a summary that restates the post.
- Don't over-hedge. Daniel states what he found and owns the opinion.
- Don't use emoji in headings or bullets.
- Don't pad. If a section works in three sentences, leave it at three.

## Reviewing a post

When asked to review a post (or via `/review-post`), check in this order and report back before changing anything:

1. **Accuracy:** technical claims, numbers, version-specific behaviour, and whether the demo actually shows what the text says. Flag anything unsure rather than guessing.
2. **Voice:** does it sound like Daniel (see above)? Quote any lines that read like documentation or AI, and suggest a rewrite in his voice.
3. **Structure:** a clear intro that says what the reader will learn, a demo or diagram that makes it click, and a takeaway at the end. Suggest the one diagram that would help most if there isn't one.
4. **Takeaways:** are the one or two key lines wrapped in `<mark>`?
5. **Spelling and grammar:** fix typos, missing apostrophes, `i` → `I`, "alot" → "a lot", run-on sentences, and product names (BigQuery, PyCharm, Azure DevOps, NoSQL, ClickHouse, Databricks). Keep his wording; correct it, don't rewrite it.
6. **Mechanics:** front matter complete, images exist, links work, code blocks have a language, and `npm run build` passes.

Never change code blocks during a proofread unless asked. Keep edits minimal and in his voice, and list every non-trivial change in the PR description.
