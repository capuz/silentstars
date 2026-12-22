---
repo: "pratikgajjar/recall"
name: "recall"
description: "Search your AI chat history across Cursor, Claude Code, Codex, and pi - fast, local, read-only."
readmeQualityOk: true
url: "https://github.com/pratikgajjar/recall"
homepage: "https://www.npmjs.com/package/@pratikgajjar/pi-recall"
language: "Go"
languages: ["Go"]
languagePcts: [92]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-30T05:39:28Z"
lastCommitAt: "2026-12-22T19:21:13Z"
lastReleaseAt: "2026-06-06T18:05:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 59
maintainers: ["pratikgajjar", "dependabot[bot]", "apple-ouyang"]
openGraphImageUrl: "https://opengraph.githubassets.com/610bc44cba0086d3a841ebf5b618004ed6976783d5686f597fc889e47a476afc/pratikgajjar/recall"
---

# recall

Search your AI chat history from the terminal. recall reads the history of
pi and Codex (Claude Code, Cursor and Cursor Agent through plugins), and finds
a past conversation in milliseconds.

Why: each coding agent keeps its own history in its own format, and searches
only that, if at all. "How did we fix that flaky test?" can be in any of them.
On a laptop with 6,060 sessions, `recall find` searches all of them in 38 ms
(median).

_Above: a real pi session. The agent searches the project's history with
`recall find`, reads the matching messages with `--context`, and answers with
the commit. The history in the image is a synthetic demo._

## How it works

1. `recall index` reads only the new lines of each session file.
2. One writer adds them to a local SQLite FTS5 index.
3. `recall find` ranks the hits with BM25 in about 40 ms.
4. `recall show` reads the full session again from its source.

recall reads each tool's own files and does not change them. It keeps one
search index at `~/.recall/index.sqlite`. You can delete the index at any
time and build it again.
