---
description: Review a blog post for accuracy, Daniel's voice, structure and spelling
argument-hint: <path or title of the post>
---

Review the sqlTechHead post: $ARGUMENTS

If no post is named, review the post changed most recently on this branch (`git diff --name-only master -- src/content/posts`).

Follow the "Reviewing a post" checklist and the "Daniel's voice" guide in CLAUDE.md. Report findings first, grouped as:

1. **Must fix:** factual errors, broken images or links, build failures
2. **Voice:** lines that don't sound like Daniel, each quoted with a suggested rewrite
3. **Structure and takeaways:** missing intro, demo, diagram or `<mark>` takeaway
4. **Proofreading:** spelling and grammar fixes, as a short list

Then ask whether to apply the fixes. When applying them, keep his wording, never touch code blocks, run `npm run build`, and open a PR that lists the changes.
