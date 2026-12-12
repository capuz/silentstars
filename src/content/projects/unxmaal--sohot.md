---
repo: "unxmaal/SoHoT"
name: "SoHoT"
description: "Self-optimizing Harness of Theseus: local image, video, speech and code generation on Apple Silicon, with a discovery loop that finds, measures and adopts better local models."
readmeQualityOk: true
url: "https://github.com/unxmaal/SoHoT"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["apple-silicon", "image-generation", "llama-cpp", "llm-evaluation", "local-llm", "mcp", "mlx", "model-evaluation", "self-hosted", "speech-to-text"]
stars: 5
forks: 3
openIssues: 103
closedIssues: 1245
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-07T00:03:53Z"
lastCommitAt: "2026-12-12T21:28:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 64
maintainers: ["unxmaal"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbde43a5e253b89f9f75a193476a2fe02a618bd7c0ccf082639919593fb5bb06/unxmaal/SoHoT"
---

# SoHoT

**Make pictures, video, speech and code on your own machine. Nothing leaves it.**

One command, `soh`, generates an image, a short video, an SVG icon, a web page,
some code, or speech in a voice you chose. It also transcribes what you say.
No account, no API key, no per-token bill, no rate limit, and no model quietly
retired out from under you.

SoHoT is the Self-optimizing Harness of Theseus. Like the ship, every plank,
engine and model in it gets replaced over time while the harness stays itself,
and it does the replacing on its own: the discovery loop finds a challenger,
measures it paired against the incumbent, and adopts it only on a significant
win.

`lh` still runs the same command as `soh` and is deprecated; it will be removed
after a transition period.

The part that makes it more than a pile of scripts: **it goes looking for better
ways to do its own job, and then proves whether they are better.**
