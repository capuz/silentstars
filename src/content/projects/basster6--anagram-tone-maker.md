---
repo: "basster6/anagram-tone-maker"
name: "anagram-tone-maker"
description: "AI-assistant skill for designing tones on the Darkglass Anagram: full block catalogue read off the device, preset validator, and USB control tools."
readmeQualityOk: true
url: "https://github.com/basster6/anagram-tone-maker"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [51, 34]
topics: ["ai-agent", "anagram", "bass", "claude-code", "darkglass", "guitar", "lv2", "preset-editor"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-15T15:32:42Z"
lastCommitAt: "2026-11-30T12:39:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 53
maintainers: ["basster6", "kwurst"]
openGraphImageUrl: "https://opengraph.githubassets.com/7030e033aecb159f9dccfe638e931ae852af205d59c2add09c0282fca7ee1bdc/basster6/anagram-tone-maker"
---

# Anagram Tone Maker

A skill that lets an AI assistant design tones for the **Darkglass Anagram**, check
them against the real preset format, and play them on the pedal over USB.

Everything it knows about the device's blocks was read from the device itself, so
no parameter, range or enumeration in here is guessed.

## What you need

- A **Darkglass Anagram** and a USB cable. Saving and deleting presets is allowed on
  firmware 1.18 and 1.19; other versions can read and audition only. Without a
  pedal you can still design and validate presets.
- **Python 3** and `pip install hidapi`. Measuring tones through the pedal also needs
  `numpy scipy sounddevice`.
- An agent that reads skills:
  - **Claude Code**, included with Claude Pro and above.
  - **Codex CLI**, included with ChatGPT Plus and above, or run with an OpenAI API key.

  Measuring and refining a tone takes many steps, so the entry plans can reach their
  usage limits within a long session.
- **Darkglass Suite quit** while you work: it holds the pedal exclusively.
