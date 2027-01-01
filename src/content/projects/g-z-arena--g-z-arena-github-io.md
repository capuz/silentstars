---
repo: "g-z-arena/g-z-arena.github.io"
name: "g-z-arena.github.io"
description: "An interactive gaming platform that combines quick games, challenges, and group competition, with an account system and player progression."
originalDescription: "منصة ألعاب إلكترونية تفاعلية، بتجمع بين الألعاب السريعة والتحديات والمنافسة الجماعية، مع نظام حسابات وتطور للاعبين."
descriptionLang: "ar"
readmeQualityOk: true
url: "https://github.com/g-z-arena/g-z-arena.github.io"
homepage: "https://g-z-arena.github.io"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [56, 33]
topics: ["admin", "arabic", "arena", "bython", "css", "css3", "dashboard", "english", "gaming", "html"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 2
watchers: 6
contributors: 5
recentReleases: 10
createdAt: "2026-11-25T14:14:01Z"
lastCommitAt: "2027-01-01T11:41:44Z"
lastReleaseAt: "2026-12-31T11:00:22Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["claude", "g-z-arena", "opaidamazed"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e23a867d4fde56c34ae49a0d2d114f7c051fc971eda1bc471e49e5b3e50ed9a/g-z-arena/g-z-arena.github.io"
---

# GZ ARENA

### Play • Compete • Level Up

**An Arabic gaming hub for mini-games, friendly competition, and community challenges.**

---

## 🛜 Local play (no internet) — Android host

In the Android app, **Games → "Local play without internet"** starts a tiny LAN server on the host phone (`app/lan/android/LanHub.java`, no third-party libraries).
Other players join the host's hotspot and open `http://<host-ip>:8080` in **any browser** — the whole site is served from the host's phone, no internet needed.

- The server only relays messages and serves the bundled `www`; all room logic runs in the host's page (`app/lan/firebase-lan.js` replaces Firebase, `app/lan/supabase-lan.js` replaces Supabase broadcast).
- Local mode uses a device-local guest profile; XP/points are **not** saved to the online account.
- The build copies the shims to `www/vendor/` and `app/patch-android.mjs` adds the plugin, `MainActivity` registration, cleartext permission and `allowNavigation` for `127.0.0.1`.

## ⚡ Welcome to GZ Arena

**GZ Arena** is a browser-based gaming platform that brings together mini-games, skill challenges, party games, and player competition in one place.
