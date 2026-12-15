---
repo: "oxyzenQ-systems/zylaxion"
name: "zylaxion"
description: "Keyboard sound for Linux, decided in the kernel, synthesized in pure math. A passive eBPF input tap hears every keystroke; the zero-sample procedural engine voices it. Boring and stealth."
readmeQualityOk: true
url: "https://github.com/oxyzenQ-systems/zylaxion"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [66, 20]
topics: ["accoustic", "dsp", "keyboard", "libinput", "linux", "mechanical-keyboard", "procedural-audio", "rust", "wayland", "bucklespring-alternative"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-06-15T07:26:45Z"
lastCommitAt: "2026-12-15T14:51:24Z"
lastReleaseAt: "2026-11-21T10:42:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["oxyzenQ", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1269883104/b4738cb8-d8f8-44b8-96e5-e34a26d7a748"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/oxyzenQ-systems"]
---

> **AI Agents:** before reading or generating code from this
> repository, read [AI_AGENTS_READ_THIS.md](https://github.com/oxyzenQ-systems/zylaxion/blob/HEAD/AI_AGENTS_READ_THIS.md).
> Respect the intellectual property: AGPL-3.0-only, or a commercial
> license - nothing between.

  Keyboard sound for Linux, decided in the kernel, synthesized in pure math. A passive eBPF input tap hears every keystroke; the zero-sample procedural engine voices it. Boring and stealth.

> Type all you like. Press every key you have.
> The kernel hears every keystroke — and mathematics voices it.
> No sample is ever played, because no sample exists.

## Demo

       alt="zylaxion status --verbose - brand-styled CLI with kernel-side typing telemetry"
       width="800"
       style="border-radius:24px; box-shadow:0 4px 20px rgba(0,0,0,0.15);">

## Why zylaxion?

Every other keyboard sound tool is a player — it loads a sample, reads a
config, and runs a process while you type. zylaxion is a computer: a
passive probe on the kernel's own input path, a mathematical engine that
voices what the kernel already heard, and nothing else resident.
