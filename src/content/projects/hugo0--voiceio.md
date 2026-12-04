---
repo: "Hugo0/voiceio"
name: "voiceio"
description: "Voice dictation for Linux that learns your voice. Local, offline, MIT. Parakeet or Whisper, streams into any app on Wayland and X11 (GNOME, KDE, Hyprland, sway)."
readmeQualityOk: true
url: "https://github.com/Hugo0/voiceio"
homepage: "https://voiceio.dev"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["asr", "dictation", "gnome", "ibus", "linux", "offline", "parakeet", "privacy", "python", "speech-to-text"]
stars: 34
forks: 5
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-08T18:29:10Z"
lastCommitAt: "2026-12-04T10:16:01Z"
lastReleaseAt: "2026-04-08T20:44:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: ["Hugo0", "abalinda"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ed19e86acdc3726470366c090ba0ebbccf646a8b4e2c00c8d7d79159f551297/Hugo0/voiceio"
discussionCount: 1
promoted: true
postedAt: "2026-11-15T08:37:20.001Z"
---

# voiceio

**Voice dictation for Linux that learns you.** Local, private, open source, and it fine-tunes itself on your own voice.

**[Try it in your browser at voiceio.dev](https://voiceio.dev)**: no install, the model runs in the tab.

- **Types anywhere.** Press your hotkey, speak, and the words stream into the focused app with a live underlined preview (IBus), on Wayland and X11: GNOME, KDE, Hyprland, sway, i3.
- **Runs on your machine.** Whisper, or NVIDIA's Parakeet (text lands ~0.7 s after you stop talking instead of ~4.4 s, with every name you use as a hotword), decodes your speech locally. No account, no server, no telemetry unless you opt in to one anonymous weekly count; logs never contain your words.
- **Learns your words.** Keep your recordings (opt-in, on your disk) and voiceio fine-tunes its model on them while the machine is idle. It switches only when the new model wins on clips it never trained on. On the author's voice: 12.1% → 4.9% word errors after one night on a laptop CPU.

## Install

**With a coding agent.** Paste this into Claude Code, Codex or any agent with a shell:
