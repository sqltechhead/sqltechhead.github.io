---
title: A data engineer's AI-first dev workflow
description: "One evening, nine pull requests and a lot of lessons: how I use a coding agent as the builder while I stay the architect and reviewer."
date: 2026-12-11 21:00:00 +0000
categories: [AI]
tags: [Claude, AI, Workflow, GitHub]
---

## Introduction

This is the first post in a new series, AI at home, where I work through one AI concept at a time by building something real with it. And before I build anything else, I wanted to sort out *how* I build. So this one is about the workflow itself.

Here's what kicked it off. One Friday evening, mostly from my phone, I chatted to Claude, and by the end of the night this blog had nine pull requests: animations, a redesigned About page, interactive explainers, every post proofread, share images, the lot. I didn't write most of that code. I did decide what got built, what changed, and what got merged.

<mark>The job didn't get smaller, it moved: less typing, more deciding and reviewing.</mark> Let's get into what that actually looks like.

## What I mean by AI-first

AI-first doesn't mean "let the AI do whatever it wants". It means the coding agent does the bulk of the typing, and I act as the architect and the reviewer. Think of it like being the senior on a team with a very fast, very keen junior who never gets tired but will absolutely make things up if you don't check.

The loop I've settled into looks like this:

<figure>
<svg data-sketch viewBox="0 0 720 260" role="img" aria-label="A loop: explore, plan, build, check, review, then capture what you learned, and round again" style="width:100%;height:auto">
  <g fill="none" stroke="#F3EEE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="20" y="40" width="150" height="56" rx="14"/>
    <rect x="285" y="40" width="150" height="56" rx="14"/>
    <rect x="550" y="40" width="150" height="56" rx="14"/>
    <rect x="550" y="170" width="150" height="56" rx="14"/>
    <rect x="285" y="170" width="150" height="56" rx="14"/>
    <rect x="20" y="170" width="150" height="56" rx="14" stroke="#F59EC5"/>
    <path d="M175 68h100M265 60l12 8-12 8"/>
    <path d="M440 68h100M530 60l12 8-12 8"/>
    <path d="M625 100v60M617 150l8 12 8-12"/>
    <path d="M545 198h-100M455 190l-12 8 12 8"/>
    <path d="M280 198h-100M190 190l-12 8 12 8"/>
    <path d="M95 165v-60M87 115l8-12 8 12" stroke="#F59EC5" stroke-dasharray="6 7"/>
  </g>
  <g font-family="Shantell Sans, cursive" font-weight="800" font-size="20" fill="#F3EEE6" text-anchor="middle">
    <text x="95" y="75">Explore</text><text x="360" y="75">Plan</text><text x="625" y="75">Build</text>
    <text x="625" y="205">Check</text><text x="360" y="205">Review</text><text x="95" y="205" fill="#F59EC5">Capture</text>
  </g>
  <g font-family="Shantell Sans, cursive" font-size="14" fill="#9C96B5" text-anchor="middle">
    <text x="95" y="24">read before writing</text><text x="360" y="24">agree it first</text><text x="625" y="24">small, one thing</text>
    <text x="625" y="250">build, test, look at it</text><text x="360" y="250">read every diff</text><text x="95" y="250">fix the cause, not the code</text>
  </g>
</svg>
</figure>

- **Explore:** get the agent to read the codebase before it changes anything. On this site it read the layouts, the global CSS and the series config before touching a thing, which is why the new bits use my colours, my fonts and my wobbly borders instead of some generic default.
- **Plan:** agree what's being built before any code exists. For the fun stuff I asked for mockups first, picked the ones I liked, and only then said "build them all".
- **Build:** one thing per branch, one PR per idea. Small PRs are the only ones you'll actually review properly.
- **Check:** build it, run it, look at it. More on this below, because it's where the bugs got caught.
- **Review:** read the diff like a junior wrote it. Because, in a sense, one did.
- **Capture:** when something goes wrong, fix the cause in the agent's instructions, not just the code.

## What one evening looked like

Here's the honest list, straight from the repo:

| PR | What it did |
|---|---|
| #65 | Animated SQL hero, pipeline doodle, taped-on post cards, squiggly links, highlighter, reading progress |
| #66 | An issue template for logging post ideas |
| #81 | Spelling and grammar across all 36 posts |
| #82 | A `CLAUDE.md` describing my tone of voice, plus a `/review-post` command |
| #83 | Easter eggs, self-drawing diagrams, copy buttons and three interactive explainers |
| #84 | A redesigned About page with a career timeline |
| #85 | Share images for every post, descriptions, and images down from 9.5 MB to 2.3 MB |
| #86 | Runnable SQL in the browser, series progress, comments, two more explainers |

Plus 14 post ideas logged as GitHub issues, this being the first of them.

The proofread alone touched 35 files: 483 lines in, 489 out.

## Where it went wrong

This is the bit that matters, so I'm not going to pretend it was all smooth.

**Bugs that only showed up when it was run.** The ClickHouse granule widget wrote its "rows skipped" number into the first square of the grid instead of the counter, because two things shared a class name. The DROP TABLE easter egg left the home page terminal standing while everything else fell off the screen. The "mark as read" tracker ticked posts off when you'd only scrolled halfway. The share images were missing their footer because of a box-sizing quirk. Every one of those passed the build. <mark>None of them would have been caught by "it compiles"; they were caught by actually opening the page and looking at it.</mark> The agent took screenshots in a headless browser and checked them, and that's now a non-negotiable step for me.

**Things that weren't bugs at all.** After merging, I couldn't see the new home page on my phone and assumed it was broken. It was Safari showing me a cached copy. A private tab fixed it. Not every problem is the AI's fault, if I'm honest.

**Process gaps.** The agent was opening PRs as *me*, using my GitHub sign-in, which means GitHub won't let me approve them. If you want a proper review gate, give the agent its own account (a bot user with write access) so you can be the reviewer rather than the author. That one's on my to-do list.

**Voice.** Left to its defaults, AI writing is polished, bullet-heavy and bland. My ClickHouse series from last year already drifted that way. So I had the agent read every post and write down how I actually sound: the "run the below", the real numbers, the admitting when I've forced a demo. That lives in `CLAUDE.md` in the repo now, and it's what this post was drafted against. You can judge whether it worked.

## What I'd tell another data engineer

Most of this is the same discipline we already use for pipelines; it just matters more now.

1. **Small PRs or no PRs.** If you wouldn't review a 3,000-line PR from a colleague, don't accept one from an agent.
2. **Make it show you, not tell you.** "Done!" means nothing. A build log, a screenshot, a query result, a timing: that's evidence.
3. **Write your standards down.** A `CLAUDE.md` with your stack, your conventions and your voice saves you repeating yourself every session. Mine even says "put the smaller table first in joins".
4. **Keep the decisions.** The agent is great at options. Picking between them, and saying no, is still your job. Tonight that meant choosing which mockups made it in, and setting the skill levels on my About page myself rather than letting it guess.
5. **Review like it's production.** Because on a blog, it is: GitHub Pages deploys the moment you merge.

The takeaway is this: <mark>an AI-first workflow is still an engineering workflow. Plan it, keep it small, check it properly, and own the result.</mark>

## What's next

Next up in this series is putting the agent to work on the home data platform, starting with pulling my energy data from the Octopus API into DuckDB. That one will have proper numbers, a runnable query or two, and, knowing me, at least one demo I've had to force a little.
