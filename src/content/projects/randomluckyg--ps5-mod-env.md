---
repo: "RandomLuckyG/ps5-mod-env"
name: "ps5-mod-env"
description: "AI-native PS5 homebrew modding, debugging & reverse-engineering studio (ps5-payload-sdk ELF daemon + Python CLI/MCP bridge + WebUI)"
readmeQualityOk: true
url: "https://github.com/RandomLuckyG/ps5-mod-env"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [67, 28]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-14T20:28:58Z"
lastCommitAt: "2026-12-29T10:27:25Z"
lastReleaseAt: "2026-12-29T07:48:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["RandomLuckyG"]
openGraphImageUrl: "https://opengraph.githubassets.com/01693278c1030b1e25fc954d287852c1fdd39e35c0331866621cf4d6a39b010a/RandomLuckyG/ps5-mod-env"
---

# PS5 Mod Env — AI-Native PS5 Modding, Debugging & RE Studio

A lean PlayStation 5 homebrew modding & reverse-engineering environment built for **both human modders and autonomous AI coding agents** (via MCP / REST / CLI / WebUI).

- **PS5 Daemon (`dist/ps5_mod_env.elf`):** All-in-one standalone stripped C++17 ELF built with `ps5-payload-sdk` (`-Os`, about 1.2 MB in the current build; the v1.1.0 release was 870 KB), loaded via `elfldr` (`:9021`) alongside `kstuff`. Protected by a per-console **6-digit PIN** on HTTP `:9500` (REST API + embedded WebUI), raw TCP binary stream `:9501`, and **built-in high-speed FTP server `:1337`** (auto-fallback `:2121`) — no external `ftpsrv` required.
- **Host CLI & MCP Server (`host/ps5_ai_bridge.py`):** Zero-required-dependency Python 3 bridge that offloads heavy reverse engineering (x86-64 disassembly, ASCII/UTF-16 string & `LEA [rip+disp32]` XREF search, Ghidra/IDA symbol maps, `XML`/`JSON`/`.shn`/`.mc4`/Cheat Engine `.CT` conversion, x86-64 patch assembly presets, `.jxr` HDR → JPEG/PNG conversion, Sony NID preflight auditing, `game_offsets.hpp` & freestanding SPRX scaffolding) to the PC.
