---
repo: "DamienDrash/sayglyph"
name: "sayglyph"
description: "Free, local dictation for macOS, Windows and Linux: hold a key, speak, release – clean text in any app. Whisper and a local LLM on your device. No cloud, no account, no telemetry."
readmeQualityOk: true
url: "https://github.com/DamienDrash/sayglyph"
homepage: "https://damiendrash.github.io/sayglyph/"
language: "Rust"
languages: ["Rust"]
languagePcts: [64]
topics: ["dictation", "linux", "llama-cpp", "local-first", "macos", "mcp", "mcp-server", "offline", "privacy", "rust"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-02T14:06:16Z"
lastCommitAt: "2026-12-27T11:31:48Z"
lastReleaseAt: "2026-12-27T01:13:58Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 85
undervaluedScore: 53
maintainers: ["DamienDrash"]
openGraphImageUrl: "https://opengraph.githubassets.com/39fc6be74fb95919245f50b1d43d98ce0dad5a34fcaf19fa11a7717199f9915c/DamienDrash/sayglyph"
discussionCount: 0
promoted: true
postedAt: "2026-12-23T01:24:24.016Z"
---

Hold <kbd>fn</kbd> (right <kbd>Ctrl</kbd> on Windows and Linux), speak, let go: your words are transcribed, cleaned up<br>
  and typed where your cursor is. Everything runs on your device. No cloud, no account, no telemetry.

## Dictation for places where voice must not leave the device

Legal, health, public sector, finance, engineering under NDA: Sayglyph gives people push-to-talk dictation and gives IT central control over it.

- **Nothing is sent anywhere.** Recognition and clean-up run on the computer, so there is no processor or sub-processor to assess.
- **IT decides the rules.** MDM profile on macOS, Group Policy on Windows, a root-owned file on Linux: history and retention, allowed models, downloads, updates, and [apps in which dictation is refused](#for-organisations).
- **Evidence without content.** The audit log records that a dictation happened, never what was said. The history is encrypted, or off.

[For organisations](#for-organisations) · [deployment guide](https://github.com/DamienDrash/sayglyph/blob/HEAD/docs/enterprise/DEPLOYMENT.md) · [threat model](https://github.com/DamienDrash/sayglyph/blob/HEAD/docs/THREAT-MODEL.md)
