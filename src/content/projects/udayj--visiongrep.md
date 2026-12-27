---
repo: "udayj/visiongrep"
name: "visiongrep"
description: "Agent-first fast, private semantic image search from the command line, powered by CLIP, single binary and written in Rust."
readmeQualityOk: true
url: "https://github.com/udayj/visiongrep"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [79, 21]
topics: ["cli", "clip", "computer-vision", "image-retrieval", "image-search", "local-first", "offline", "onnx", "rust", "semantic-search"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-08-27T12:08:31Z"
lastCommitAt: "2026-12-27T12:46:42Z"
lastReleaseAt: "2026-12-26T12:10:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 51
maintainers: ["udayj"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4bdce46bc7067255734b1e81c5852100ad7d393b178c4e3ccb987c34df65cad/udayj/visiongrep"
---

# visiongrep

visiongrep searches a folder of images by what is in them. You describe what you want, show it
an example, or do both, and it prints the closest matches.

```sh
visiongrep "a dog on a beach" ./photos
```

It is written mainly for coding agents such as Claude Code and Codex, though it works just as
well by hand. An agent is good at knowing what it wants (a cover photo for a site, more pictures
like the three already in a mood board) and bad at opening four thousand files to find them.
visiongrep does the finding and leaves the choosing to the agent.

Results are printed to stdout as plain text, JSON or NUL-separated paths, so they can go
straight into `jq`, `xargs`, `cp` or anything else. Progress and errors go to stderr. Exit code 1
means nothing matched and 2 means something went wrong.

The CLIP models run on your machine. They are downloaded once, about 375 MB, and after that
searches work offline.
