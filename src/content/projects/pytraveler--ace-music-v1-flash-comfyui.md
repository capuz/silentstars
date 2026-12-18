---
repo: "pytraveler/ACE-Music-V1-Flash-ComfyUI"
name: "ACE-Music-V1-Flash-ComfyUI"
description: "Local ACE Music V1 Flash generation,  with a piano-roll score editor, covers, vocal separation, MIDI and GGUF songwriting for ComfyUI."
readmeQualityOk: true
url: "https://github.com/pytraveler/ACE-Music-V1-Flash-ComfyUI"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [75, 25]
stars: 35
forks: 5
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-12T20:26:48Z"
lastCommitAt: "2026-12-18T22:21:46Z"
lastReleaseAt: "2026-12-18T15:05:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 27
maintainers: ["pytraveler"]
openGraphImageUrl: "https://opengraph.githubassets.com/576281b02f6e53b51d698ed9ab01b39576a99ce0bc1679f5cff1f9e7d7abde92/pytraveler/ACE-Music-V1-Flash-ComfyUI"
---

# ACE Music Flash for ComfyUI

ComfyUI nodes for [ACE Music V1 Flash](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash).
Describe the sound and write the lyrics. Flash writes a score and sings it on your computer.
You get the ABC score, the generation settings and a 48 kHz stereo track.

[Russian version](https://github.com/pytraveler/ACE-Music-V1-Flash-ComfyUI/blob/HEAD/README_RU.md) | [Chinese version](https://github.com/pytraveler/ACE-Music-V1-Flash-ComfyUI/blob/HEAD/README_ZH.md) | [Changelog](https://github.com/pytraveler/ACE-Music-V1-Flash-ComfyUI/blob/HEAD/CHANGELOG.md)

*The lyrics from example 1, with `duration=0` and `seed=8`. Flash wrote 18 bars in C major at
100 BPM. Here the two previews let you listen and read the notes side by side.*

```text
caption + lyrics
       |
       v
  YAML plan + ABC score
       |
       v
  music tokens (25/s) -> DiT (AB3, 15 steps) -> VAE -> 48 kHz stereo
```

Start with **ACE Flash Generate Song**. It finds or downloads the checkpoint on the first run.
You can leave **Options** disconnected. Only example 7 needs a separate service.
