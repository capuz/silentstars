---
repo: "KeyArgo/hail-hermes"
name: "hail-hermes"
description: "Talk to your Hermes agent out loud — in the desktop panel, or from a Wear OS watch it pairs with in four digits."
readmeQualityOk: true
url: "https://github.com/KeyArgo/hail-hermes"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [56, 25]
topics: ["ai-agent", "galaxy-watch", "hermes-agent", "hermes-plugin", "local-llm", "nous-research", "smartwatch", "speech-to-text", "text-to-speech", "voice"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-11T21:26:10Z"
lastCommitAt: "2026-12-02T09:29:31Z"
lastReleaseAt: "2026-12-02T07:14:41Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 14
maintainers: ["KeyArgo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1454515604/99a095f4-0336-4009-b504-b9cefe797308"
discussionCount: 0
---

# Hail Hermes

**Talk to your Hermes agent out loud — in the desktop panel, or from a watch it pairs with in four digits.**

Hail Hermes is a Hermes Agent plugin: a hub, a desktop panel, and an Android watch app, so your
self-hosted agent gets a voice, a face, scheduled nudges, and the wrist's battery as an agent tool.
**The panel is the product and needs no hardware**; the watch is the extension you pair later.

```bash
hermes plugins install inovinlabs/hail-hermes --yes-deps --enable
```

Then restart Hermes Desktop and click **Hail Hermes** in the left rail — the plugin is a page in the
app, not a window behind a chip (the status-bar ⌚ and `Alt+Shift+H` are the quick paths). Press **Run
the 60-second demo**: three real questions, answered aloud through the real hub, with no watch
involved. Pairing a
watch is optional — [docs/INSTALL.md](https://github.com/KeyArgo/hail-hermes/blob/HEAD/docs/INSTALL.md) has the steps, and the panel does everything
without one.

Requires Hermes Agent and ffmpeg for speech (`hermes pm install --tools-only` once if the setup check
flags it). Local network only: the watch finds this computer on the same Wi-Fi.
