---
title: Designing Halo with Claude
description: "I'm building a desk assistant that's also a stream deck: a Raspberry Pi 4B, a 7 inch touchscreen, a dot-matrix face, and Claude doing the thinking and a lot of the typing. This one's the plan and the design: the buttons, the link to the PC, the voice and the case."
date: 2026-12-29 20:00:00 +0000
categories: [AI]
tags: [Claude, AI, Raspberry Pi, Python, 3D printing]
---

## Introduction

This one started with Iron Man. I wanted my own Jarvis: something on my desk I could talk to like a person, with Claude doing the thinking.

A few redesigns later it's called Halo, and it's two things in one box. It's a voice assistant with a face, and it's a stream deck: a page of big touch buttons that open things on my PC. Tap Grafana and Grafana opens. Say "Hey Halo, open Grafana staging" and the same thing happens, only with more small talk.

It's the same way of working as [the Pokédex](/posts/BuildingAPokedexWithAI/): Claude does a lot of the typing, I make the decisions and check everything. I set two rules this time. **No soldering**, so every part has to plug in. And **no new subscriptions**, so Claude runs on the plan I already pay for and all the speech runs on the Pi.

This post is the plan and the design: what Halo does, how a button on a Pi safely opens something on a PC, how the voice works, and what the case looks like.

> The software is written and runs on a PC, but Halo hasn't been on the real Pi yet, and the case isn't printed. What you'll see here is the real app running on a computer, and drawings of the case, not a finished gadget.
{: .prompt-info }

## What it does

Here's a run-through: opening Databricks, Grafana and an app, asking for ClickHouse out loud, setting a timer, what happens when the PC is off, and the settings page.

<figure>
<video controls preload="metadata" playsinline poster="/assets/images/HaloDemoPoster.jpg" style="width:100%;height:auto;border-radius:12px">
  <source src="/assets/video/HaloDemo.mp4" type="video/mp4">
</video>
<figcaption>The real Halo screen, with a pretend PC next to it. Both voices are computer-made, and his replies are scripted for the demo.</figcaption>
</figure>

He also does the weather, a shopping list and a to-do list, all by voice. The buttons don't need any of that though. With no microphone, no speaker and no Claude, it's still a perfectly good stream deck.

### What he sounds like

The voice is Alba, a Scottish voice for a free text-to-speech model called Piper. It's small enough to run on the Pi itself, so nothing he says goes off to a speech service.

<figure>
<audio controls preload="none" src="/assets/audio/HaloHello.mp3" style="width:100%"></audio>
<figcaption>The two-note chime when he notices you, then hello. The chime is generated in Python too.</figcaption>
</figure>

### The face

He's 560 dots: 28 across and 20 down, each at one of five brightness levels. There are no pictures of a face anywhere in the code. An expression is a handful of numbers (how tall the eyes are, where they're looking, how far the smile curves) and the dots are worked out from those on every frame.

<figure>
<img src="/assets/images/HaloFaces.png" alt="Four of Halo's expressions side by side: listening, thinking, speaking and in trouble" loading="lazy" style="width:100%;height:auto;border-radius:12px">
<figcaption>Listening, thinking, speaking, and "I can't reach your PC". The mouth follows how loud his voice is.</figcaption>
</figure>

It's not just for looks either. A frown tells you something failed before you've read a word of the message.

## What's inside

| Part | What it does | Got it? |
|---|---|---|
| Raspberry Pi 4B | Runs the screen, the hearing and the voice | Yes |
| 7 inch 800×480 touchscreen | HDMI for the picture, USB for the touch | Yes |
| USB speaker | His voice | Not yet |
| USB microphone | His ears | Not yet |
| USB light strip | The glow round the back of the case | Not yet |
| 3D-printed case | Holds the lot | Waiting on me and a tape measure |

Touch, speaker, microphone and lights use up all four USB ports, so there's no room for anything else.

That table hides a nice little trap. My first design had a Lights button on the home page. Then it turned out the Pi 4B can only switch the power to all four USB ports together, so turning the lights off would also turn off the touchscreen you'd need to turn them back on. The Lights button is now a Mic button.

## Tap a button, open a thing

Have a go. This is a copy of Halo's screen with a demo set of buttons. Tap one, and underneath you'll see what the Pi sends and what the PC does with it. Nothing opens on your computer, I promise.

<div class="halo" id="halo-demo">
<div class="hl-screen"><div class="hl-left"><svg class="hl-face" viewBox="0 0 280 200" role="img" aria-label="Halo's dot-matrix face"></svg><div class="hl-title" aria-live="polite"></div></div><div class="hl-grid" role="group" aria-label="Halo's buttons"></div></div>
<div class="hl-info" aria-live="polite"><div><div class="hl-head">The Pi sends</div><div class="hl-code hl-sends">Tap a button</div></div><div><div class="hl-head">The PC looks it up</div><div class="hl-code hl-looks">…</div></div></div>
</div>
<style>
.halo { margin: 1.6em 0; padding: 18px; background: var(--panel, #1e2240); border: 2px solid var(--line, #3a3f66); border-radius: 26px 10px 24px 12px / 12px 24px 10px 26px; }
.hl-screen { display: flex; gap: 2%; aspect-ratio: 800 / 480; background: #10163f; border-radius: 12px; padding: 1.8%; box-sizing: border-box; }
.hl-left { width: 35%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.hl-face { width: 100%; height: auto; }
.hl-title { min-height: 1.5em; font: 700 clamp(11px, 2.4vw, 17px)/1.4 var(--font-body, sans-serif); color: #fff; text-align: center; }
.hl-grid { flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 2.4%; }
.hl-grid.few { grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(2, 1fr); }
.hl-grid button { min-width: 0; min-height: 0; border: 0; margin: 0; padding: 2px; border-radius: 12px; cursor: pointer; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4%; font: 700 clamp(9px, 2vw, 14px)/1.2 var(--font-body, sans-serif); overflow: hidden; }
.hl-grid button:active { filter: brightness(.72); }
.hl-grid button:focus-visible { outline: 3px solid #f3eee6; outline-offset: 2px; }
.hl-grid svg { width: 42%; max-height: 55%; }
.hl-info { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
.hl-info > div { min-width: 0; }
.hl-head { font: 800 18px var(--font-hand, 'Shantell Sans', cursive); color: var(--yellow, #ffc857); margin-bottom: 6px; }
.hl-info .hl-code { margin: 0; padding: 10px 12px; min-height: 6em; white-space: pre-wrap; overflow-wrap: anywhere; font: 14px/1.5 var(--font-mono, monospace); color: var(--text-2, #cfc9de); background: var(--bg, #15182b); border: 2px solid var(--line, #3a3f66); border-radius: 12px; }
@media (max-width: 640px) { .halo { padding: 10px; } .hl-info { grid-template-columns: 1fr; gap: 10px; } .hl-info .hl-code { min-height: 4.5em; } }
</style>
<script>
(function () {
  var root = document.getElementById('halo-demo'); if (!root) return;
  var ICONS = {"apps":"M-3 -5L-3.1 -4.5L-3.3 -4L-3.6 -3.6L-4 -3.3L-4.5 -3.1L-5 -3L-12 -3L-12.5 -3.1L-13 -3.3L-13.4 -3.6L-13.7 -4L-13.9 -4.5L-14 -5L-14 -12L-13.9 -12.5L-13.7 -13L-13.4 -13.4L-13 -13.7L-12.5 -13.9L-12 -14L-5 -14L-4.5 -13.9L-4 -13.7L-3.6 -13.4L-3.3 -13L-3.1 -12.5L-3 -12L-3 -5M14 -5L13.9 -4.5L13.7 -4L13.4 -3.6L13 -3.3L12.5 -3.1L12 -3L5 -3L4.5 -3.1L4 -3.3L3.6 -3.6L3.3 -4L3.1 -4.5L3 -5L3 -12L3.1 -12.5L3.3 -13L3.6 -13.4L4 -13.7L4.5 -13.9L5 -14L12 -14L12.5 -13.9L13 -13.7L13.4 -13.4L13.7 -13L13.9 -12.5L14 -12L14 -5M-3 12L-3.1 12.5L-3.3 13L-3.6 13.4L-4 13.7L-4.5 13.9L-5 14L-12 14L-12.5 13.9L-13 13.7L-13.4 13.4L-13.7 13L-13.9 12.5L-14 12L-14 5L-13.9 4.5L-13.7 4L-13.4 3.6L-13 3.3L-12.5 3.1L-12 3L-5 3L-4.5 3.1L-4 3.3L-3.6 3.6L-3.3 4L-3.1 4.5L-3 5L-3 12M14 12L13.9 12.5L13.7 13L13.4 13.4L13 13.7L12.5 13.9L12 14L5 14L4.5 13.9L4 13.7L3.6 13.4L3.3 13L3.1 12.5L3 12L3 5L3.1 4.5L3.3 4L3.6 3.6L4 3.3L4.5 3.1L5 3L12 3L12.5 3.1L13 3.3L13.4 3.6L13.7 4L13.9 4.5L14 5L14 12","back":"M15 0L-15 0M-4 -11L-15 0L-4 11","bars":"M-15 -14L-15 10M-6 -14L-6 10M3 -14L3 10M12 0L12 10","calculator":"M12 13L11.9 13.8L11.6 14.5L11.1 15.1L10.5 15.6L9.8 15.9L9 16L-9 16L-9.8 15.9L-10.5 15.6L-11.1 15.1L-11.6 14.5L-11.9 13.8L-12 13L-12 -13L-11.9 -13.8L-11.6 -14.5L-11.1 -15.1L-10.5 -15.6L-9.8 -15.9L-9 -16L9 -16L9.8 -15.9L10.5 -15.6L11.1 -15.1L11.6 -14.5L11.9 -13.8L12 -13L12 13M-6 -8L6 -8M-6 1L-6 1M0 1L0 1M6 1L6 1M-6 9L-6 9M0 9L0 9M6 9L6 9","chart":"M-18 8L-6 -5L4 3L18 -13","crop":"M-9 -17L-9 9L17 9M-17 -9L9 -9L9 17","desktop":"M16 5L15.9 5.8L15.6 6.5L15.1 7.1L14.5 7.6L13.8 7.9L13 8L-13 8L-13.8 7.9L-14.5 7.6L-15.1 7.1L-15.6 6.5L-15.9 5.8L-16 5L-16 -11L-15.9 -11.8L-15.6 -12.5L-15.1 -13.1L-14.5 -13.6L-13.8 -13.9L-13 -14L13 -14L13.8 -13.9L14.5 -13.6L15.1 -13.1L15.6 -12.5L15.9 -11.8L16 -11L16 5M-7 14L7 14","folder":"M-16 12L-16 -12L-5 -12L-1 -7L16 -7L16 12L-16 12","layers":"M-16 -16L0 -8L16 -16M-16 -8L0 0L16 -8M-16 0L0 8L16 0","lock":"M13 13L12.9 13.8L12.6 14.5L12.1 15.1L11.5 15.6L10.8 15.9L10 16L-10 16L-10.8 15.9L-11.5 15.6L-12.1 15.1L-12.6 14.5L-12.9 13.8L-13 13L-13 1L-12.9 0.2L-12.6 -0.5L-12.1 -1.1L-11.5 -1.6L-10.8 -1.9L-10 -2L10 -2L10.8 -1.9L11.5 -1.6L12.1 -1.1L12.6 -0.5L12.9 0.2L13 1L13 13M-8 -4L-7.8 -5.6L-7.4 -7.1L-6.7 -8.4L-5.7 -9.7L-4.4 -10.7L-3.1 -11.4L-1.6 -11.8L-0 -12L1.6 -11.8L3.1 -11.4L4.4 -10.7L5.7 -9.7L6.7 -8.4L7.4 -7.1L7.8 -5.6L8 -4","mic":"M5 -3L4.8 -1.7L4.3 -0.5L3.5 0.5L2.5 1.3L1.3 1.8L0 2L0 2L-1.3 1.8L-2.5 1.3L-3.5 0.5L-4.3 -0.5L-4.8 -1.7L-5 -3L-5 -12L-4.8 -13.3L-4.3 -14.5L-3.5 -15.5L-2.5 -16.3L-1.3 -16.8L-0 -17L-0 -17L1.3 -16.8L2.5 -16.3L3.5 -15.5L4.3 -14.5L4.8 -13.3L5 -12L5 -3M11 -3L10.8 -0.9L10.2 1.2L9.1 3.1L7.8 4.8L6.1 6.1L4.2 7.2L2.1 7.8L0 8L-2.1 7.8L-4.2 7.2L-6.1 6.1L-7.8 4.8L-9.1 3.1L-10.2 1.2L-10.8 -0.9L-11 -3M0 8L0 14M-6 14L6 14","note":"M12 13L11.9 13.8L11.6 14.5L11.1 15.1L10.5 15.6L9.8 15.9L9 16L-9 16L-9.8 15.9L-10.5 15.6L-11.1 15.1L-11.6 14.5L-11.9 13.8L-12 13L-12 -13L-11.9 -13.8L-11.6 -14.5L-11.1 -15.1L-10.5 -15.6L-9.8 -15.9L-9 -16L9 -16L9.8 -15.9L10.5 -15.6L11.1 -15.1L11.6 -14.5L11.9 -13.8L12 -13L12 13M-6 -7L6 -7M-6 0L6 0M-6 7L2 7","pause":"M-6 -13L-6 13M6 -13L6 13","pulse":"M-17 2L-9 2L-4 -12L4 12L9 2L17 2","settings":"M-16 -9L16 -9M-16 9L16 9M9.5 -9L9.2 -7.7L8.5 -6.5L7.3 -5.8L6 -5.5L4.7 -5.8L3.5 -6.5L2.8 -7.7L2.5 -9L2.8 -10.3L3.5 -11.5L4.7 -12.2L6 -12.5L7.3 -12.2L8.5 -11.5L9.2 -10.3L9.5 -9L6 -9M-2.5 9L-2.8 10.3L-3.5 11.5L-4.7 12.2L-6 12.5L-7.3 12.2L-8.5 11.5L-9.2 10.3L-9.5 9L-9.2 7.7L-8.5 6.5L-7.3 5.8L-6 5.5L-4.7 5.8L-3.5 6.5L-2.8 7.7L-2.5 9L-6 9","sound":"M-15 -5L-8 -5L1 -13L1 13L-8 5L-15 5L-15 -5M10.1 -7.1L10.7 -6.3L11.3 -5.6L11.8 -4.7L12.2 -3.8L12.6 -2.9L12.8 -2L13 -1L13 0L13 1L12.8 2L12.6 2.9L12.2 3.8L11.8 4.7L11.3 5.6L10.7 6.3L10.1 7.1","table":"M16 11L15.9 11.8L15.6 12.5L15.1 13.1L14.5 13.6L13.8 13.9L13 14L-13 14L-13.8 13.9L-14.5 13.6L-15.1 13.1L-15.6 12.5L-15.9 11.8L-16 11L-16 -11L-15.9 -11.8L-15.6 -12.5L-15.1 -13.1L-14.5 -13.6L-13.8 -13.9L-13 -14L13 -14L13.8 -13.9L14.5 -13.6L15.1 -13.1L15.6 -12.5L15.9 -11.8L16 -11L16 11M-16 -4L16 -4M-16 5L16 5M-5 -14L-5 14","terminal":"M-14 -10L-3 0L-14 10M2 11L15 11"};
  var PAGES = {"main":{"t":"","c":0,"b":[["Databricks","layers","red","page","databricks"],["Grafana","chart","amber","page","grafana"],["ClickHouse","bars","green","page","clickhouse"],["Desktop","desktop","blue","pc","desktop"],["Apps","apps","blue","page","apps"],["Pause","pause","red","pc","play_pause"],["Mic","mic","amber","halo","mic"],["PC sound","sound","green","pc","sound"],["Settings","settings","blue","halo","settings"]]},"databricks":{"t":"Databricks","c":1,"b":[["Production","layers","red","pc","databricks_production"],["Staging","layers","green","pc","databricks_staging"],["Back","back","blue","page","main"]]},"grafana":{"t":"Grafana","c":1,"b":[["Production","chart","red","pc","grafana_production"],["Staging","chart","green","pc","grafana_staging"],["Back","back","blue","page","main"]]},"clickhouse":{"t":"ClickHouse","c":1,"b":[["Production","bars","red","pc","clickhouse_production"],["Staging","bars","green","pc","clickhouse_staging"],["Back","back","blue","page","main"]]},"apps":{"t":"","c":0,"b":[["Terminal","terminal","blue","pc","terminal"],["Files","folder","amber","pc","files"],["Excel","table","green","pc","excel"],["Notepad","note","blue","pc","notepad"],["Calculator","calculator","amber","pc","calculator"],["Tasks","pulse","green","pc","tasks"],["Snip","crop","red","pc","snip"],["Lock PC","lock","red","pc","lock"],["Back","back","blue","page","main"]]}};
  var ACTS = {"grafana_production":{"url":"https://…"},"grafana_staging":{"url":"https://…"},"clickhouse_production":{"url":"https://…"},"clickhouse_staging":{"url":"https://…"},"desktop":{"keys":"win+d"},"play_pause":{"keys":"play_pause"},"sound":{"keys":"volume_mute"},"terminal":{"app":"wt.exe"},"files":{"app":"explorer.exe"},"excel":{"app":"excel.exe"},"notepad":{"app":"notepad.exe"},"calculator":{"app":"calc.exe"},"tasks":{"app":"taskmgr.exe"},"snip":{"keys":"win+shift+s"},"lock":{"app":"rundll32.exe","args":"user32.dll,LockWorkStation"},"databricks_production":{"url":"https://…"},"databricks_staging":{"url":"https://…"}};
  var COLOUR = { red: '#ff5a4d', amber: '#ffa62e', green: '#1fbf87', blue: '#3f8cff' };
  var NS = 'http://www.w3.org/2000/svg';
  var grid = root.querySelector('.hl-grid'), title = root.querySelector('.hl-title');
  var sends = root.querySelector('.hl-sends'), looks = root.querySelector('.hl-looks'), face = root.querySelector('.hl-face');
  // The face, worked out the same way as the real one: numbers in, dots out.
  var dots = [];
  for (var y = 0; y < 20; y++) for (var x = 0; x < 28; x++) {
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', x * 10 + 5); c.setAttribute('cy', y * 10 + 5); c.setAttribute('r', 4.3); c.setAttribute('fill', '#fff');
    face.appendChild(c); dots.push([x, y, c]);
  }
  function cover(d) { return Math.min(1, Math.max(0, 0.5 - d)); }
  function eye(x, y, middle, high) {
    var w = 2.7, h = Math.max(0.5, high), r = Math.min(w, h);
    var dx = Math.abs(x - middle) - w + r, dy = Math.abs(y - 5.5) - h + r;
    return cover(Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r);
  }
  function mouth(x, y) {
    var a = (x - 13.5) / 7.5; if (Math.abs(a) > 1) return 0;
    return cover(Math.abs(y - 14 - 2 * (0.5 - a * a)) - 0.8);
  }
  function draw(high) {
    dots.forEach(function (d) {
      var v = d[1] < 9.5 ? Math.max(eye(d[0], d[1], 8, high), eye(d[0], d[1], 19, high)) : mouth(d[0], d[1]);
      d[2].setAttribute('opacity', Math.round(v * 4) / 4);
    });
  }
  function blink() { draw(0.5); setTimeout(function () { draw(3.7); }, 130); }
  draw(3.7);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(blink, 4200);
  var closing = null;
  function show(name) {
    clearTimeout(closing);
    var page = PAGES[name]; title.textContent = page.t; grid.textContent = '';
    grid.classList.toggle('few', page.b.length <= 4);
    page.b.forEach(function (b) {
      var e = document.createElement('button'); e.type = 'button'; e.style.background = COLOUR[b[2]];
      var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
      s.setAttribute('viewBox', '-20 -20 40 40'); s.setAttribute('aria-hidden', 'true');
      p.setAttribute('d', ICONS[b[1]]); p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#fff');
      p.setAttribute('stroke-width', 3); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
      s.appendChild(p); e.appendChild(s); e.appendChild(document.createTextNode(b[0]));
      e.addEventListener('click', function () { press(b, page); });
      grid.appendChild(e);
    });
  }
  function press(b, page) {
    if (b[3] === 'page') {
      sends.textContent = 'Nothing. It only turns the page.'; looks.textContent = '…';
      show(b[4]); grid.querySelector('button').focus({ preventScroll: true });
    } else if (b[3] === 'halo') {
      sends.textContent = 'Nothing. ' + b[0] + ' is on the Pi itself.'; looks.textContent = '…';
    } else {
      var a = ACTS[b[4]];
      sends.textContent = 'POST /run\n{"action": "' + b[4] + '"}\n+ time, one-time number, signature';
      looks.textContent = '[actions.' + b[4] + ']\n' + Object.keys(a).map(function (k) { return k + ' = "' + a[k] + '"'; }).join('\n');
      if (page.c) { clearTimeout(closing); closing = setTimeout(function () { show('main'); }, 900); }
    }
  }
  show('main');
})();
</script>

There's one design choice in there I'd push on any project: **production is always red and staging is always green**. Same two colours on every page, with the page's name under his face. "Hang on, which one am I in?" isn't a question you want to be asking after you've run something.

### The Pi only ever sends a name

This is the decision everything else hangs off. The Pi doesn't send a web address, and it definitely doesn't send a command. It sends a name, like `grafana_staging`. What that name *means* is in a file on the PC:

```toml
[actions.grafana_staging]
url = "https://your-name.grafana.net/d/your-dashboard"

[actions.snip]
keys = "win+shift+s"

[actions.calculator]
app = "calc.exe"
```

If you're a SQL Server person, you've done this before. It's giving an application `EXECUTE` on a few stored procedures instead of letting it send its own SQL. The caller picks from a list, and it can't invent anything that isn't on it.

It matters more than usual here, because the thing pressing the buttons is sometimes Claude, and Claude has been reading the web. If a dodgy page ever talked him into something daft, the worst he can do to my PC is press a button that's already on it. <mark>Don't rely on the model behaving. Give it a short list of safe things to choose from, and keep the list somewhere it can't edit.</mark>

### Proving it was Halo that asked

A little web server on your PC that opens things is exactly the kind of thing you don't want anyone else on the Wi-Fi poking at. So the two get paired once, by typing in a code, and after that every request is signed with that shared key:

```python
def signature(key: bytes, method: str, path: str, sent: str, nonce: str, body: bytes) -> str:
    head = "\n".join((method, path, sent, nonce, "")).encode()
    return hmac.new(key, head + body, hashlib.sha256).hexdigest()
```

The time and a one-time number (the nonce) are both part of what's signed. The PC turns away anything more than 60 seconds old, and it remembers the numbers it's seen recently so none of them works twice. It's a unique constraint with a clean-up job, basically.

Here are four requests sent to the real helper, one after the other:

| What was sent | What came back |
|---|---|
| A properly signed `grafana_staging` | `200`, and it opens |
| The exact same request again | `401` That request was already used. |
| The same signature, with the action changed to `format_c` | `401` The pairing code doesn't match this PC. Pair again. |
| `format_c`, properly signed | `404` Your PC has no action called format_c. |

That last one is my favourite. Even with the right key, you can't ask for something that isn't on the list.

One honest gap: the requests are signed but not encrypted. Someone on my network could see *that* I pressed a button. They just can't press it themselves.

Why Wi-Fi, and not have the Pi pretend to be a USB keyboard like a real stream deck might? Because the Pi 4B's USB-C port is also where its power goes in, and a PC's USB port may not give it enough.

## Talking to him

The voice is a pipeline, and like any pipeline the interesting question is what runs where.

<figure>
<svg data-sketch viewBox="0 0 720 270" role="img" aria-label="On the Pi: the microphone, spotting Hey Halo, and speech to text. Only the text goes to Claude. The reply comes back as text and is spoken on the Pi" style="width:100%;height:auto">
  <g fill="none" stroke="#F3EEE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="20" y="50" width="130" height="56" rx="14"/>
    <rect x="195" y="50" width="130" height="56" rx="14"/>
    <rect x="370" y="50" width="130" height="56" rx="14"/>
    <rect x="570" y="50" width="130" height="146" rx="14" stroke="#F59EC5"/>
    <rect x="370" y="140" width="130" height="56" rx="14"/>
    <rect x="195" y="140" width="130" height="56" rx="14"/>
    <path d="M154 78h34M180 70l12 8-12 8"/>
    <path d="M329 78h34M355 70l12 8-12 8"/>
    <path d="M504 78h58M554 70l12 8-12 8" stroke="#F59EC5"/>
    <path d="M566 168h-58M516 160l-12 8 12 8" stroke="#F59EC5"/>
    <path d="M366 168h-34M340 160l-12 8 12 8"/>
    <path d="M535 24v196" stroke="#9C96B5" stroke-dasharray="6 7"/>
  </g>
  <g font-family="Shantell Sans, cursive" font-weight="800" font-size="19" fill="#F3EEE6" text-anchor="middle">
    <text x="85" y="85">Mic</text><text x="260" y="85">"Hey Halo"</text><text x="435" y="85">Words</text>
    <text x="635" y="130" fill="#F59EC5">Claude</text><text x="435" y="175">Voice</text><text x="260" y="175">Speaker</text>
  </g>
  <g font-family="Shantell Sans, cursive" font-size="14" fill="#9C96B5" text-anchor="middle">
    <text x="85" y="34">always listening</text><text x="260" y="34">nothing leaves until this</text><text x="435" y="34">speech to text</text>
    <text x="435" y="218">a sentence at a time</text><text x="270" y="256">all on the Pi</text><text x="635" y="256">only text gets here</text>
  </g>
</svg>
<figcaption>The dashed line is my Wi-Fi. Sound never crosses it.</figcaption>
</figure>

The Pi listens for "Hey Halo", turns what you say next into text, and only that text goes to Claude. Everyday chat goes to Haiku, which is the lightest on my plan's limits. If a question needs proper thought, Haiku can pass it up to Opus, and Halo tells you he's having a think.

What comes back gets spoken one sentence at a time. The first sentence is being said while Claude's still writing the rest. Think of it like operators in a query plan: waiting for the whole reply would be a Sort, sat there until it's got every row. This is a Nested Loop, handing rows over as soon as it has them.

### Does "Hey Halo" actually work?

Mostly. I don't have the microphone yet, so this was tested with 28 computer-made British voices:

| Test | He woke up |
|---|---|
| Quiet room | 79% of the time |
| Background noise | 63% of the time |

That's all right for a first go, but it's not great, and real voices might do better or worse. There were two good lessons on the way though:

- **Give it decoys.** "Hey how" and "hey hello" sound a lot like "Hey Halo", so they're both in the wake word list, marked as *not* him. Now when he hears one, it matches the decoy instead of waking him up.
- **Start fresh every time.** The wake word spotter missed most attempts when it ran as one long stream. Giving it a new stream each time someone starts talking fixed it.

And if he doesn't hear you, tap his face. Nice and easy.

## The case

Before he was Halo, he was a snail. A bright yellow one called Shelley, with the Pi in the shell.

<figure>
<img src="/assets/images/HaloSnail.jpg" alt="A 3D design of a yellow snail with a red shell and a dot-matrix face on a blue screen" loading="lazy" style="display:block;margin:0 auto;width:min(100%,460px);height:auto;border-radius:12px">
<figcaption>Shelley. Gone, but not forgotten.</figcaption>
</figure>

Then I decided I wanted buttons as well as a face, and the whole thing got replanned: new Pi, new name, new case. There was a superhero mask with a flip-up faceplate after that, which sounded brilliant and didn't look it. What I've gone with is much simpler, a floating slab:

<figure>
<img src="/assets/images/HaloCase.jpg" alt="The floating slab case from the front and the back: a tilted screen on a neck above a chunky base, with a blue glow behind it" loading="lazy" style="width:100%;height:auto;border-radius:12px">
<figcaption>The design, front and back. The Pi goes behind the screen, the speaker and microphone go in the base, and the light strip hides behind the edge. You can still see the old Lights button, bottom left.</figcaption>
</figure>

Like the Pokédex case, it's generated by a Python script. That's handy right now, because I haven't measured the screen properly yet and the sizes in there are typical ones for a 7 inch panel:

```text
// rough: typical 7 inch sizes; replace with the real screen's
param glass_w = 165 mm in 155..185 mm "Screen glass width"
param glass_h = 107 mm in 95..120 mm "Screen glass height"
```

So nothing gets printed until I've been at it with a ruler. A guess is fine in a design, as long as it's labelled as a guess.

## How the work was split

- **Claude wrote the code**, about 3,700 lines of Python with 78 tests. One package runs on both machines, and the tests run on Windows and Linux on every pull request. On Windows they really do open Notepad.
- **The Pokédex set the standards.** I pointed Claude at that repo's `CLAUDE.md` and told it to build Halo the same way. Same tooling, same layout, and a new `CLAUDE.md` for this one's decisions and gotchas.
- **I made the calls.** The voice, the face, the name, no soldering, no snail. Quick rough pictures first, then build the one I pick. Saying "no, that doesn't look good" to a picture is a lot cheaper than saying it to a finished print.

## What I'd tell another data engineer

1. **Send names, not instructions.** If an agent can trigger something, let it pick from a list you own. It's stored procedures all over again.
2. **Try to break your own security.** Replay a request, change what's in it, ask for something that isn't on the list. "It's signed" means a lot more once you've watched it say no.
3. **Say what hasn't been tested.** Halo's `CLAUDE.md` has a status section that says, in plain words, he's never run on a Pi. "It works on my machine" is fine as long as everyone knows which machine.

## What's next

The real thing. Measure the screen, get the speaker and microphone, print the slab, and find out what a Pi 4B makes of all this. I'm expecting at least one thing to go wrong that no test would've caught, and that'll be the next Halo post.
