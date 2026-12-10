---
repo: "genaforvena/grainneukeln"
name: "grainneukeln"
description: "An audio/video granular resynthesis scripting language (gk), driven by the source's own rhythm"
readmeQualityOk: true
url: "https://github.com/genaforvena/grainneukeln"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["audio", "diy", "granular-synthesis", "sampler", "tui", "uxn", "uxntal", "experimental-music", "librosa", "music-production"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 3
recentReleases: 5
createdAt: "2023-02-10T18:47:53Z"
lastCommitAt: "2026-12-10T15:48:38Z"
lastReleaseAt: "2026-12-09T20:58:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 76
maintainers: ["genaforvena"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c4fb9be21222f65f635b10c3c83bdb07b7bd60ba11ad66efeb2b137d78501b0/genaforvena/grainneukeln"
---

# gk: a rhythmic scripting language

gk is a rhythmic scripting language. A script takes one audio file you already have (a song, a field recording, a voice memo) and rebuilds it into new audio, with each grain lined up to the source's beat. The same script on the same source with the same `seed` always gives the same bytes. Nothing else has to be installed for the core path: no Python, no ffmpeg, no runtime.

It is one self-contained program, `gk` (`gk.exe` on Windows), written in Rust.

A script is a few statements, one per line or separated by `|`,
each `operator arguments`. It turns one source into one edit list (each grain's output time, its read position
in the source, whether it plays backwards, its speed), and the same script on the same source with the same
`seed` always gives the same bytes. A script with no `seed` statement uses seed 0, so it repeats exactly on every run
(checked: two runs of `gk -e 'grid 2 | pick random'` are byte-identical). For a different take, write the seed in the
script: `seed 7 | grid 2 | pick random`. The script form has no `--seed` flag (it is rejected there, before or after
`-e`); `--dump-grains PATH` goes after `OUT.wav`.

One line:
