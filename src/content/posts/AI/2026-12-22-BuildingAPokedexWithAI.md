---
title: Building a Pokédex for Christmas with an AI co-pilot
description: "I'm building my boys a real Pokédex each for Christmas: a Pico 2, a 3D-printed case, a lot of soldering, and Claude doing a lot of the typing. Here's how it went, mistakes and all."
date: 2026-12-22 20:00:00 +0000
categories: [AI]
tags: [Claude, AI, Raspberry Pi, CircuitPython, 3D printing]
---

## Introduction

I said the next post in AI at home would be about pulling my energy data into DuckDB. That one's still coming, but this jumped the queue, because it has a deadline I can't move: Christmas Eve.

My two boys are getting a Pokédex each. Not a toy one, a real handheld I've built: a Raspberry Pi Pico 2, a 3.5" screen, ten buttons, two speakers and a rechargeable battery, all in a 3D-printed case with their name on the back. It lists all 1,025 Pokémon, plays each one's cry, and reads its entry out loud.

I'm a total beginner at 3D printing, and I was using the project to learn Python along the way. So this was a proper test of the workflow from my [last post](/posts/AIFirstDevWorkflow/): the agent does a lot of the typing, I make the decisions and check everything. <mark>The difference this time is that half the work is physical, and an agent can't hold a soldering iron.</mark>

## What it does

Here's a run-through of the app: the home menu, an entry with its cry and narration, search with the D-pad, the "Who's that Pokémon?" quiz, browsing by category, shiny mode and settings.

<figure>
<video controls preload="metadata" playsinline poster="/assets/images/PokedexDemoPoster.jpg" style="width:100%;height:auto;border-radius:12px">
  <source src="/assets/video/PokedexDemo.mp4" type="video/mp4">
</video>
<figcaption>The Pokédex app, with the first 151 Pokémon on the card.</figcaption>
</figure>

## The design

<figure>
<video controls preload="metadata" playsinline poster="/assets/images/PokedexPlanPoster.jpg" style="width:100%;height:auto;border-radius:12px">
  <source src="/assets/video/PokedexPlan.mp4" type="video/mp4">
</video>
<figcaption>The design: the app, the board, then the case.</figcaption>
</figure>

## What's inside

| Part | What it does |
|---|---|
| Raspberry Pi Pico 2 | The brains: an RP2350 with 520 KB of RAM, running CircuitPython |
| Waveshare 3.5" (G) | 480×320 screen over SPI |
| MAX98357A amp and two 8 Ω speakers | Cries, narration and the start-up jingle |
| microSD breakout | All the Pokémon data |
| USB-C charger board and a 1,100 mAh LiPo | Charging, and boosting the battery up to 5 V |
| Ten 6 × 6 mm switches | D-pad, A, B, Start, Select and two shoulder buttons |

It actually started life as a Pi Zero 2 W with a camera to "scan" Pokémon. The Zero was hard to get hold of, so I switched to the Pico 2 and dropped the camera. Honestly, it's a better device for it.

## The data engineering bit

This is the part I enjoyed most, because it's the same problem we solve at work, just smaller. The Pico has 520 KB of RAM and no operating system. You can't put a database on it, and you certainly can't call an API from it. So all the heavy lifting happens on my PC, and the Pico only ever reads files that were built for exactly the screen it's drawing.

<figure>
<svg data-sketch viewBox="0 0 720 190" role="img" aria-label="PokéAPI is fetched once into SQLite on the PC, built into files on an SD card, and the Pico 2 only reads what's on screen" style="width:100%;height:auto">
  <g fill="none" stroke="#F3EEE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="20" y="64" width="140" height="56" rx="14"/>
    <rect x="200" y="64" width="140" height="56" rx="14"/>
    <rect x="380" y="64" width="140" height="56" rx="14"/>
    <rect x="560" y="64" width="140" height="56" rx="14" stroke="#F59EC5"/>
    <path d="M164 92h28M182 84l12 8-12 8"/>
    <path d="M344 92h28M362 84l12 8-12 8"/>
    <path d="M524 92h28M542 84l12 8-12 8" stroke="#F59EC5"/>
  </g>
  <g font-family="Shantell Sans, cursive" font-weight="800" font-size="20" fill="#F3EEE6" text-anchor="middle">
    <text x="90" y="99">PokéAPI</text><text x="270" y="99">SQLite</text><text x="450" y="99">SD card</text>
    <text x="630" y="99" fill="#F59EC5">Pico 2</text>
  </g>
  <g font-family="Shantell Sans, cursive" font-size="14" fill="#9C96B5" text-anchor="middle">
    <text x="90" y="44">the source</text><text x="270" y="44">on my PC</text><text x="450" y="44">built once</text><text x="630" y="44">520 KB of RAM</text>
    <text x="90" y="150">fetched once</text><text x="270" y="150">about an hour</text><text x="450" y="150">about 570 MB</text><text x="630" y="150">reads only what's shown</text>
  </g>
</svg>
</figure>

There are three Python tools on the PC side:

- **`pokedex-fetch`** pulls everything from PokéAPI into SQLite: species, stats, evolutions, moves, abilities, type matchups, artwork and cries. For all 1,025 Pokémon that's about an hour the first time.
- **`pokedex-narrate`** generates the spoken entries with a local text-to-speech voice.
- **`pokedex-sdcard`** turns the database into files the Pico can use straight away. That's about 570 MB for the full set.

What ends up on the card will look familiar to anyone who's tuned a query:

- **`index.tsv`** holds every name, number and type, and nothing else. It's small enough to keep in memory for the list and search. Think of it as a narrow covering index: just the columns the hot path needs.
- **`mon/0025.json`** is one file per Pokémon, read only when you open that entry. That's your key lookup.
- **Pictures are 8-bit BMPs already sized for each screen**, and sounds are mono 16-bit WAVs, so the Pico streams them off the card with no decoding at all.
- **Browse by category works out its counts on the PC.** Each category gets a compact binary file with a value per Pokémon, so when you pick "Legendary", the Pico recounts every other category with a single read per category. It's basically a pre-aggregated bitmap. Pick Legendary and colour only offers colours some legendary actually has, with their counts.

The takeaway is this: <mark>do the expensive work upstream, once, and shape the output for the one query that reads it.</mark> It's the same reason we build aggregate tables and materialized views instead of hammering the raw data every time.

## How the work was split

This ran across three places, and keeping them in step was most of the battle.

- **Claude Code in VS Code** wrote the firmware and the PC tools. The repo has a `CLAUDE.md` that records the decisions and the gotchas, so every new session starts knowing them. My favourite line in it: PokéAPI's version group ids "are NOT release order". It's written down once, so no future session trips over it again.
- **Claude in chat** handled the hardware: the parts list, the wiring, and a step-by-step soldering guide with a diagram for every step. The plan lives in one document that both sides read, and it's the source of truth for pins and wiring. When the code changes a pin, the plan changes too.
- **The case is code.** I didn't drag shapes around in a CAD tool: the case is a Python script that builds it from solid shapes, so "make the screw holes deeper" is a one-line change and a re-export. It prints on my Bambu P1S, with each boy's name inlaid on the back in a second colour.

And then there's me, the multimeter and the soldering iron. That's the bit no agent can do.

## What went wrong (the honest bit)

A lot, if I'm honest. Here's the short version:

- **Screws stripped the holes.** First I made the pilot holes bigger, and they still stripped. The real cause was 8 mm screws bottoming out in holes that weren't deep enough. Deeper holes fixed it.
- **The posts inside the back snapped off with the supports.** Flaring the base of each post fixed that.
- **The power switch fell straight through its slot**, so the case grew a little clip to hold it in.
- **The supports on the front were welded on.** Switching to Tree Slim supports with a 0.28 mm gap between the support and the part made them pop off by hand.
- **The power board kept switching itself off.** This was the big one. The charger board is really a power-bank module, and power banks turn their 5 V off after about 30 seconds if the load is small, assuming your phone's finished charging. To the board, a Pokédex sitting on its menu looks exactly like a charged phone. The fix: wire the board's wake pin to the Pico and have the code "press" it every 20 seconds, and rewire the power switch so the Pico runs straight off the battery and can wake the 5 V itself.
- **I soldered a wire onto the wrong pad.** It only worked after a USB-C cable had been plugged in, which was the clue. A pad on the flipped-over board looked like the right one and wasn't.

That power board is worth dwelling on, because the agent recommended it and didn't spot the auto-off. A quick look at what chip it used would have caught it. <mark>Review a parts list like you'd review a PR: the agent is great at options, but checking them is still your job.</mark>

## What I'd tell another data engineer

1. **The multimeter is your query plan.** "It doesn't work" gets you nowhere. "It reads 1.6 V where it should be 5" tells you exactly where to look. Same as reading the plan before you guess at the query.
2. **Write the gotchas down where the agent will read them.** The `CLAUDE.md` and the plan document did more for this project than any single prompt.
3. **One step at a time when you can't undo it.** Code has git. A wire you've cut in the wrong place doesn't. For the power rework I had it walk me through one cut at a time, and checked each one before the next.
4. **Shape the data for the reader.** 520 KB of RAM forces you to think about what the screen actually needs. Most dashboards would benefit from the same discipline.

## What's next

The first build is nearly there: the power works, the buttons are going in, and the SD card is being stubborn about mounting. Then it's the second build, hopefully a lot quicker now I know where the traps are, all before Christmas Eve. After that, it's back to the energy data and DuckDB, I promise.
