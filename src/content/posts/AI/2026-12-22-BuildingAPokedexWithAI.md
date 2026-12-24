---
title: Building a Pokédex for Christmas with an AI co-pilot
description: "I'm building my boys a real Pokédex each for Christmas: a Pico 2, a 3D-printed case, and Claude doing a lot of the typing. This one's the plan and the design: the app, the data on the card, the board and the case."
date: 2026-12-22 20:00:00 +0000
categories: [AI]
tags: [Claude, AI, Raspberry Pi, CircuitPython, 3D printing]
---

## Introduction

I said the next post in AI at home would be about pulling my energy data into DuckDB. That one's still coming, but this jumped the queue, because it has a deadline I can't move: Christmas Eve.

My two boys are getting a Pokédex each. Not a toy one, a real handheld I've built: a Raspberry Pi Pico 2, a 3.5" screen, ten buttons, two speakers and a rechargeable battery, all in a 3D-printed case with their name on the back. It lists all 1,025 Pokémon, plays each one's cry, and reads its entry out loud.

I'm a total beginner at 3D printing, and I was using the project to learn Python along the way. So this was a proper test of the workflow from my [last post](/posts/AIFirstDevWorkflow/): the agent does a lot of the typing, I make the decisions and check everything. <mark>The difference this time is that half the work is physical, and an agent can't hold a soldering iron.</mark>

This post is the plan and the design: what the app does, how the data gets onto the card, how the board is wired and what the case looks like. The build itself, and everything that went wrong in it, gets its own post.

## What it does

Here's a run-through of the app: the home menu, an entry with its cry and narration, search with the D-pad, the "Who's that Pokémon?" quiz, browsing by category, shiny mode and settings.

<figure>
<video controls preload="metadata" playsinline poster="/assets/images/PokedexDemoPoster.jpg" style="width:100%;height:auto;border-radius:12px">
  <source src="/assets/video/PokedexDemo.mp4" type="video/mp4">
</video>
<figcaption>The Pokédex app, with the first 151 Pokémon on the card.</figcaption>
</figure>

### What it sounds like

Sound was a big part of it for me. A Pokédex that doesn't do the cry isn't a Pokédex. Here's the start-up jingle, and then Charmander's entry: the cry, then the entry read out loud.

<figure>
<audio controls preload="none" src="/assets/audio/PokedexJingle.mp3" style="width:100%"></audio>
<figcaption>The start-up jingle. It's original, generated note by note in Python, so there's no recording to licence.</figcaption>
</figure>

<figure>
<audio controls preload="none" src="/assets/audio/PokedexCharmander.mp3" style="width:100%"></audio>
<figcaption>Opening Charmander: the cry, then the entry, recorded off the device.</figcaption>
</figure>

The voice is a local text-to-speech model run on my PC, with an effect to make it sound like it's coming out of the device and a 10 dB boost so it holds up through two tiny speakers. Every sound on the card is a mono 16-bit WAV at 22,050 Hz. The Pico doesn't decode anything, it just streams the file off the card through a 1 KB read buffer into a 16 KB mixer buffer. That bigger buffer is there to ride out a full screen redraw (about 340 ms), which otherwise drained it and made it crackle.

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

### Every pin, and what's on it

The Pico 2 has 40 pads down its two sides and this design uses most of them. Hover or tap a pin to see what it does, or pick a group to light it up.

<div class="pinmap" id="pinmap" aria-label="Interactive Pico 2 pin map">
<div class="pm-legend" role="group" aria-label="Highlight a group of pins"></div>
<div class="pm-body"><svg class="pm-svg" viewBox="0 0 400 580" role="img" aria-label="Raspberry Pi Pico 2 seen from the top, USB at the top, with each pin coloured by what it's wired to"></svg><div class="pm-info" aria-live="polite"><div class="pm-pin">Tap or hover a pin</div><div class="pm-what">Each coloured pad is wired to something. Grey pads are ground, and the faded ones aren't used.</div></div></div>
</div>
<style>
.pinmap { margin: 1.6em 0; padding: 18px; background: var(--panel, #1e2240); border: 2px solid var(--line, #3a3f66); border-radius: 26px 10px 24px 12px / 12px 24px 10px 26px; }
.pm-legend { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.pm-legend button { font: 700 15px var(--font-body, 'Atkinson Hyperlegible', sans-serif); color: var(--text-2, #cfc9de); background: var(--bg, #15182b); border: 2px solid var(--line, #3a3f66); border-radius: 18px 10px 20px 12px; padding: 5px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
.pm-legend button i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
.pm-legend button[aria-pressed="true"] { border-color: var(--yellow, #ffc857); color: var(--text, #f3eee6); }
.pm-body { display: flex; gap: 18px; align-items: flex-start; }
.pm-svg { width: 56%; max-width: 380px; height: auto; flex: none; }
.pm-info { flex: 1; min-width: 0; padding-top: 8px; }
.pm-pin { font: 800 26px var(--font-hand, 'Shantell Sans', cursive); color: var(--text, #f3eee6); margin-bottom: 6px; }
.pm-what { color: var(--text-2, #cfc9de); font-size: 17px; line-height: 1.5; }
.pm-what b { color: var(--text, #f3eee6); }
.pm-svg .pad { cursor: pointer; transition: opacity .15s; }
.pm-svg .pad:focus { outline: none; }
.pm-svg .pad:focus circle, .pm-svg .pad.on circle { stroke: #f3eee6; stroke-width: 3; }
.pm-svg.dim .pad:not(.hl) { opacity: .22; }
.pm-svg text { font-family: var(--font-body, 'Atkinson Hyperlegible', sans-serif); font-size: 15px; fill: var(--text-2, #cfc9de); }
@media (max-width: 640px) { .pm-body { flex-direction: column; } .pm-svg { width: 100%; } .pm-info { min-height: 7.5em; } }
</style>
<script>
(function () {
  var root = document.getElementById('pinmap'); if (!root) return;
  var G = {
    screen: ['Screen', '#8db8ff'], sd: ['SD card', '#86e3c4'], amp: ['Amp', '#ffc857'],
    btn: ['Buttons', '#ff8a7a'], power: ['Power', '#f3eee6'], gnd: ['Ground', '#6b6890'], none: ['Not used', '#2c3157']
  };
  // Pico 2 pads, top view, USB at the top: 1-20 down the left, 21-40 up the right.
  var P = [
    [1,'GP0','amp','Amp <b>BCLK</b>, the I²S bit clock.'],
    [2,'GP1','amp','Amp <b>LRC</b>, word select. I²S needs it on the pin straight after the clock.'],
    [3,'GND','gnd','Ground.'],
    [4,'GP2','amp','Amp <b>DIN</b>, the audio data.'],
    [5,'GP3','btn','<b>Up</b> on the D-pad.'],
    [6,'GP4','btn','<b>Down</b> on the D-pad.'],
    [7,'GP5','btn','<b>Left</b> on the D-pad.'],
    [8,'GND','gnd','Ground.'],
    [9,'GP6','btn','<b>Right</b> on the D-pad.'],
    [10,'GP7','btn','The <b>A</b> button.'],
    [11,'GP8','btn','The <b>B</b> button.'],
    [12,'GP9','btn','<b>Start</b>: the menu, from anywhere.'],
    [13,'GND','gnd','Ground.'],
    [14,'GP10','sd','SD card <b>SCK</b>, on its own SPI bus (SPI1).'],
    [15,'GP11','sd','SD card <b>MOSI</b>.'],
    [16,'GP12','sd','SD card <b>MISO</b>.'],
    [17,'GP13','sd','SD card <b>CS</b>.'],
    [18,'GND','gnd','Ground.'],
    [19,'GP14','btn','<b>Select</b>.'],
    [20,'GP15','btn','The <b>L</b> shoulder button.'],
    [21,'GP16','screen','Screen <b>MISO</b> (cable pin 9).'],
    [22,'GP17','screen','Screen <b>LCD_CS</b> (cable pin 6).'],
    [23,'GND','gnd','Ground.'],
    [24,'GP18','screen','Screen <b>SCLK</b> (cable pin 7), SPI0 at 40 MHz.'],
    [25,'GP19','screen','Screen <b>MOSI</b> (cable pin 8).'],
    [26,'GP20','screen','Screen <b>LCD_DC</b>, data or command (cable pin 5).'],
    [27,'GP21','screen','Screen <b>LCD_RST</b> (cable pin 4).'],
    [28,'GND','gnd','Ground.'],
    [29,'GP22','power','The charger board\'s <b>K</b> pin. The Pico taps it every 20 seconds so the board never decides it\'s idle and switches its 5 V off.'],
    [30,'RUN','none','Not used.'],
    [31,'GP26','screen','Touch <b>TP_CS</b> (cable pin 2). Held high: the touch chip shares the screen\'s bus and isn\'t used yet.'],
    [32,'GP27','btn','The <b>R</b> shoulder button.'],
    [33,'AGND','gnd','Analogue ground.'],
    [34,'GP28','power','<b>Battery level</b>. Battery + through a 100k / 100k divider, read every 30 seconds for the icon in the corner.'],
    [35,'VREF','none','Not used.'],
    [36,'3V3','power','<b>3.3 V out</b>. Also feeds the screen\'s backlight, so it\'s simply always on.'],
    [37,'3V3_EN','none','Not used.'],
    [38,'GND','gnd','Ground.'],
    [39,'VSYS','power','<b>Power in</b>. Battery +, through the power switch and a 1N5819 diode.'],
    [40,'VBUS','none','USB 5 V from the Pico\'s own socket.']
  ];
  var NS = 'http://www.w3.org/2000/svg', svg = root.querySelector('.pm-svg');
  var info = root.querySelector('.pm-pin'), what = root.querySelector('.pm-what');
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  el('rect', { x: 120, y: 30, width: 160, height: 530, rx: 14, fill: '#1f5b47', stroke: '#86e3c4', 'stroke-width': 2 });
  el('rect', { x: 172, y: 14, width: 56, height: 34, rx: 6, fill: '#9c96b5' });
  var t = el('text', { x: 200, y: 300, 'text-anchor': 'middle', style: "font: 800 26px var(--font-hand, 'Shantell Sans', cursive); fill: #f3eee6" }); t.textContent = 'Pico 2';
  var t2 = el('text', { x: 200, y: 326, 'text-anchor': 'middle', style: 'font-size: 14px; fill: #cfc9de' }); t2.textContent = 'USB at the top';
  var pads = [];
  P.forEach(function (p) {
    var n = p[0], left = n <= 20, row = left ? n - 1 : 40 - n;
    var x = left ? 134 : 266, y = 62 + row * 25.5;
    var g = el('g', { class: 'pad', tabindex: 0, role: 'button', 'aria-label': 'Pin ' + n + ', ' + p[1] });
    el('circle', { cx: x, cy: y, r: 9, fill: G[p[2]][1] }, g);
    var lab = el('text', { x: left ? 112 : 288, y: y + 5, 'text-anchor': left ? 'end' : 'start' }, g); lab.textContent = p[1];
    var hit = el('rect', { x: left ? 40 : 250, y: y - 12, width: 110, height: 24, fill: 'transparent' }, g);
    g._p = p; pads.push(g);
    function pick() {
      pads.forEach(function (q) { q.classList.toggle('on', q === g); });
      info.textContent = 'Pin ' + n + ' · ' + p[1]; info.style.color = p[2] === 'none' || p[2] === 'gnd' ? '' : G[p[2]][1];
      what.innerHTML = p[3];
    }
    g.addEventListener('mouseenter', pick); g.addEventListener('click', pick); g.addEventListener('focus', pick);
  });
  var legend = root.querySelector('.pm-legend'), active = null;
  ['screen', 'sd', 'amp', 'btn', 'power'].forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<i style="background:' + G[k][1] + '"></i>' + G[k][0];
    b.addEventListener('click', function () {
      active = active === k ? null : k;
      legend.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && active === k)); });
      svg.classList.toggle('dim', !!active);
      pads.forEach(function (q) { q.classList.toggle('hl', q._p[2] === active); });
    });
    legend.appendChild(b);
  });
})();
</script>

A few design choices fall out of that map:

- **The screen and the SD card get a bus each.** The screen is on SPI0 at 40 MHz, the card is on SPI1 at 12 MHz, so the two never have to take turns. The touch chip shares the screen's bus, but I'm not using touch yet, so its select pin is just held high.
- **Ten buttons, no resistors.** One leg goes to its own pin, the other goes to ground, and the Pico's internal pull-ups do the rest. CircuitPython's `keypad` module handles the debouncing.
- **The battery level is two resistors.** Battery + goes through a 100k / 100k divider into GP28, so the Pico reads half the battery voltage. It checks every 30 seconds and the icon goes yellow below 3.45 V.
- **The charger board gets tapped every 20 seconds.** It's really a power-bank module, and power banks switch their 5 V off when the load looks too small, like a phone that's finished charging. So the Pico "presses" its K pin every 20 seconds to keep it awake. How I found that out is a story for the build post.

<details>
<summary>The full pin list</summary>

| Pico pin | Wired to |
|---|---|
| GP0, GP1, GP2 | Amp: BCLK, LRC, DIN (I²S) |
| GP3, GP4, GP5, GP6 | D-pad: up, down, left, right |
| GP7, GP8, GP9 | A, B, Start |
| GP14, GP15, GP27 | Select, L, R |
| GP10, GP11, GP12, GP13 | SD card: SCK, MOSI, MISO, CS (SPI1) |
| GP16, GP17, GP18, GP19, GP20, GP21 | Screen: MISO, CS, SCLK, MOSI, DC, RST (SPI0) |
| GP26 | Touch CS, held high |
| GP22 | Charger board K pin, tapped every 20 s |
| GP28 | Battery level, through a 100k / 100k divider |
| 3V3 | 3.3 V out, and the screen backlight |
| VSYS | Battery +, through the switch and a 1N5819 diode |
| GND | Everything's ground, including the other leg of every button |

</details>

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

### A database on an SD card

Here's the whole card, drawn the way I'd draw a schema at work. One small file the Pico keeps in memory, and everything else looked up by number when it's needed.

<figure>
<svg data-sketch viewBox="0 0 720 400" role="img" aria-label="The SD card layout: index.tsv is loaded into RAM, and the Pokémon's number is used to find its entry, pictures and sounds on the card" style="width:100%;height:auto">
  <g fill="none" stroke="#F3EEE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="20" y="40" width="230" height="80" rx="14" stroke="#FFC857"/>
    <rect x="330" y="20" width="370" height="72" rx="14"/>
    <rect x="330" y="106" width="370" height="72" rx="14"/>
    <rect x="330" y="192" width="370" height="72" rx="14"/>
    <rect x="330" y="278" width="370" height="72" rx="14" stroke="#86E3C4"/>
    <path d="M254 80h30M284 56V314M284 56h40M284 142h40M284 228h40M284 314h40" stroke="#9C96B5"/>
    <path d="M314 48l10 8-10 8M314 134l10 8-10 8M314 220l10 8-10 8M314 306l10 8-10 8" stroke="#9C96B5"/>
  </g>
  <g font-family="Shantell Sans, cursive" font-weight="800" font-size="20" fill="#F3EEE6">
    <text x="40" y="74" fill="#FFC857">index.tsv</text>
    <text x="350" y="52">mon/0025.json</text>
    <text x="350" y="138">art/0025.bmp, spr/, ev72/ …</text>
    <text x="350" y="224">cry/0025.wav, say/0025.wav</text>
    <text x="350" y="310" fill="#86E3C4">cat/colour.bin, has.bin …</text>
  </g>
  <g font-family="Shantell Sans, cursive" font-size="15" fill="#9C96B5">
    <text x="40" y="102">34 KB, kept in RAM</text>
    <text x="30" y="160">number, name, search key,</text>
    <text x="30" y="180">types and region,</text>
    <text x="30" y="200">for the list and search</text>
    <text x="350" y="76">the entry, read when you open it</text>
    <text x="350" y="162">8-bit pictures, drawn straight off the card</text>
    <text x="350" y="248">16-bit mono, streamed while it plays</text>
    <text x="350" y="334">pre-counted on the PC for Browse</text>
    <text x="330" y="385">The number is the key: #25 is always 0025.</text>
  </g>
</svg>
<figcaption>What's on the card. Only index.tsv lives in memory, everything else is found by the Pokémon's number.</figcaption>
</figure>

The lookup is about as simple as it gets. The file name *is* the key, so there's nothing to search:

```python
def file(self, folder, pokemon_id, extension):
    """e.g. file("cry", 25, "wav") -> "<root>/cry/0025.wav"."""
    return f"{self.root}/{folder}/{pokemon_id:04d}.{extension}"
```

If you're a SQL Server person, think of `index.tsv` as a narrow nonclustered index that's always in the buffer pool, and the `mon/` folder as the table. The list and search only ever touch the index. Open an entry and you do one key lookup, straight to `0025.json`, with the file system doing the seek. The Pico even keeps the last entry it read, because the entry screen and the evolution screen both ask for the same one.

Browse is the bit I'm proudest of. Each category's file holds, for every Pokémon in index order, a count byte and then that many 2-byte value numbers. And `has.bin` is a bitmap: per category, one bit per Pokémon saying whether it has any value in it at all. With 17 categories and 1,025 Pokémon, that's 17 × 129 bytes, so **the whole bitmap is 2,193 bytes**. Picks in one category OR together, picks across categories AND together. That's a bitmap index, in 2 KB.

### 520 KB, and what I keep out of it

520 KB sounds like nothing, and it is. Here's where it goes once the app has started:

<figure>
<svg data-sketch viewBox="0 0 720 170" role="img" aria-label="Of the Pico's 520 KB of RAM, about 137 KB is free once the app has started" style="width:100%;height:auto">
  <g fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="30" y="56" width="660" height="56" rx="14" stroke="#F3EEE6"/>
    <path d="M516 60v48" stroke="#F3EEE6"/>
    <rect x="522" y="62" width="162" height="44" rx="10" stroke="#86E3C4" stroke-dasharray="7 7"/>
  </g>
  <g font-family="Shantell Sans, cursive" font-weight="800" font-size="20" fill="#F3EEE6">
    <text x="30" y="40">520 KB of RAM</text>
    <text x="690" y="40" fill="#86E3C4" text-anchor="end">~137 KB free</text>
  </g>
  <g font-family="Shantell Sans, cursive" font-size="15" fill="#9C96B5">
    <text x="50" y="90">CircuitPython, the screen, fonts, the index, buffers</text>
    <text x="30" y="142">Measured with gc.mem_free() at the end of start-up.</text>
  </g>
</svg>
<figcaption>What's left once everything's loaded.</figcaption>
</figure>

So the design is mostly about what *doesn't* go into memory:

- **Pictures never load into RAM.** They're drawn with `displayio.OnDiskBitmap`, which reads the BMP off the card as it draws.
- **Sounds never load either.** They stream through that 1 KB buffer.
- **The index stores types as one byte each**, not as strings, which keeps all 1,025 Pokémon to a few tens of KB.
- **Browse keeps one category's list in memory at a time.**
- **The audio is set up first, before anything else.** Its buffers need one unbroken block of memory, and once the heap's been chopped up by everything else there isn't one.

Reading the index taught the same lesson. Reading the whole 34 KB file in one go left holes in memory that later screens couldn't fit into, so opening the Pokédex died with a `MemoryError`. Reading it line by line avoided that, but took 15 to 20 seconds. The answer was in between:

```python
# Read in 4 KB blocks and split them in memory: line by line from the SD
# card took 15-20 s on the Pico, and reading the whole 34 KB at once left
# holes in the heap that later screens couldn't allocate into.
rest = b""
with open(path, "rb") as f:
    while True:
        block = f.read(4096)
        if not block:
            break
        lines = (rest + block).split(b"\n")
        rest = lines.pop()
        for line in lines:
            dex._add_line(line)
```

It's batch size tuning, basically. Too small and you drown in round trips, too big and you run out of memory. Same as picking a batch size for a bulk insert.

### What one Pokémon costs on the card

The full card is about 570 MB, and it's worth knowing where that goes. Pictures are 8-bit BMPs with a 256-colour palette, so their size is fixed by their box: one byte a pixel plus about 1 KB of palette and header. Sound is 22,050 samples a second at 2 bytes each.

| File | Size |
|---|---|
| Entry artwork, up to 160 × 160 | up to 26 KB |
| List preview, up to 112 × 112 | up to 13 KB |
| Evolution pictures, 72, 44 and 26 px | up to 6, 3 and 2 KB |
| Quiz silhouette, up to 160 × 160 | up to 26 KB |
| Shiny versions of the artwork, preview and evolution pictures | up to 50 KB more |
| **All the pictures for one Pokémon** | **up to about 126 KB** |
| Sound, cry or narration | **43 KB for every second** |

So all of one Pokémon's pictures together are about the same as three seconds of narration. Across all 1,025, the pictures can't be more than about 130 MB, which means <mark>most of that 570 MB is the Pokémon talking</mark>. If I ever need the space back, the first thing to go is sample rate, not pictures.

## The case is code

I didn't drag shapes around in a CAD tool. The case is a Python script that builds every part out of solid shapes, so "make the screw holes deeper" is a one-line change and a re-export. Spin it round below. These are the real parts I print, straight from the files.

<figure>
<iframe src="/assets/embeds/pokedex-case.html" title="The Pokédex case in 3D: the front, the back and the buttons" loading="lazy" style="width:100%;aspect-ratio:16/10;border:0;border-radius:12px;display:block"></iframe>
<figcaption>Drag to spin it. Front, back and buttons. I've filled in the name on the back for this one.</figcaption>
</figure>

- **The front** holds the screen and the button plates.
- **The back** takes the Pico, the battery and the two speakers, with the emblem inlaid in a second colour.
- **The buttons** are printed in black, along with a face plate.

Everything prints on my Bambu P1S.

## How the work was split

This ran across three places, and keeping them in step was most of the battle.

- **Claude Code in VS Code** wrote the firmware and the PC tools. The repo has a `CLAUDE.md` that records the decisions and the gotchas, so every new session starts knowing them. My favourite line in it: PokéAPI's version group ids "are NOT release order". It's written down once, so no future session trips over it again.
- **Claude in chat** handled the hardware: the parts list, the wiring, and a step-by-step soldering guide with a diagram for every step. The plan lives in one document that both sides read, and it's the source of truth for pins and wiring. When the code changes a pin, the plan changes too.
- **The case is code**, as above. Each boy's name is inlaid on the back in a second colour.

And then there's me, the multimeter and the soldering iron. That's the bit no agent can do.

## The build

That's the plan. The build had plenty of its own moments: stripped screw holes, supports welded to the front, and a power board that kept switching itself off. That gets its own post.

## What I'd tell another data engineer

1. **Write the gotchas down where the agent will read them.** The `CLAUDE.md` and the plan document did more for this project than any single prompt.
2. **Shape the data for the reader.** 520 KB of RAM forces you to think about what the screen actually needs. Most dashboards would benefit from the same discipline.
3. **Design the files around the lookups.** The number is the key, the index is the only thing in memory, and anything that needs counting gets counted on the PC. Work out the queries first and the layout falls out of them.

## What's next

Next up is the build post: the soldering, the printing, and every trap I fell into on the way. After that, it's back to the energy data and DuckDB, I promise.
