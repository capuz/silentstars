---
repo: "cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases"
name: "awesome-gpt-6-3-astra-guide-and-use-cases"
description: "2,051 GPT-6.3 Astra use cases and 2,507 demos from X: games, 3D worlds, animation, audio, video editing and coding, each linked to the original post, in 11 languages. Includes GPT-6.3 Astra skills and the GPT-6.2 Astra archive. Curated by EvoLink."
readmeQualityOk: true
url: "https://github.com/cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases"
homepage: "https://evolink.ai//gpt-6-3-astra-prompts"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["animation", "astra", "awesome-list", "demos", "evolink", "threejs", "use-cases", "visual-coding", "gpt-6-2-astra", "blender"]
stars: 95
forks: 8
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-03T05:39:54Z"
lastCommitAt: "2026-12-20T08:58:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 17
maintainers: ["cheercheung"]
openGraphImageUrl: "https://opengraph.githubassets.com/706a812894d785871c33c91485ab69962e51d19e9a3dad6421327269ba800ebe/cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases"
---

## 🎞️ Skill: City Arc Montage

Give your agent one city. It researches 36–40 local things with sources, shoots every one in the same locked composition, scores the film with AI music and cuts a 20-second 1080p montage to the beat.

**Install for Claude Code**

```bash
npx skills add cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases --skill city-arc-montage --agent claude-code --global && npm install -g @evolinkai/cli && evolink auth login
```

**Install for Codex**

```bash
npx skills add cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases --skill city-arc-montage --agent codex --global && npm install -g @evolinkai/cli && evolink auth login
```

Then ask: `Make a city arc montage of Kyoto.`

Needs Python 3.9+ with numpy, ffmpeg and Node.js 22+. Images, video and music are generated through [EvoLink](https://evolink.ai/?utm_source=github&utm_medium=readme&utm_campaign=gpt-6-3-astra-usecases&utm_content=city_arc_montage_skill); a full film is quoted at about $5 at public prices, and the agent shows the quote before it spends anything. [Skill files](https://github.com/cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases/blob/HEAD/skills/city-arc-montage/SKILL.md)
