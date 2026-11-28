---
repo: "clipy-recorder/clipy"
name: "clipy"
description: "The AI-native screen recorder. Record your screen and talk; the people you share it with and your AI agents both get it."
readmeQualityOk: true
url: "https://github.com/clipy-recorder/clipy"
homepage: "https://clipy.online"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [61, 31]
topics: ["agent-readable", "ai-agents", "arec", "claude-code", "codex", "cursor", "local-first", "macos", "privacy", "rust"]
stars: 384
forks: 1984
openIssues: 133
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-22T16:08:49Z"
lastCommitAt: "2026-11-28T12:06:39Z"
lastReleaseAt: "2026-11-23T17:31:16Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "fork_magnet"]
healthScore: 60
undervaluedScore: 23
maintainers: ["github-actions[bot]", "manovagyanik1", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e88d4fe5e02f4bc1a1c505a875be018fab92c922c30e73fb490e75472fc268c/clipy-recorder/clipy"
discussionCount: 0
---

The open-source, AI-native screen recorder. Let your AI agents watch any video and see your screen.

	 |
	 |
	 |
	 |
	 |

	 |
	 |
	 |

	It is the quickest way to get a feel for Clipy. Record a bug, share the link, and see how your team and your AI agent act on it. Free to start.

## Give your AI agent eyes in 30 seconds

In Claude Code:

```text
/plugin marketplace add clipy-recorder/clipy
/plugin install watch@clipy
```

Then hand it any video and ask:

```text
/watch https://www.youtube.com/watch?v=<id> what are the setup steps?
/watch https://www.loom.com/share/<id> list every bug the speaker points out
/watch ./demo.mov summarize this
```

No account and no login. YouTube captions and Loom transcripts are fetched on
your machine, and a video file is transcribed on your machine. Claude answers
with the timestamps behind each claim, so you can check them in seconds.
Details in [plugins/watch](https://github.com/clipy-recorder/clipy/blob/HEAD/plugins/watch/README.md).

### Show Claude your screen

```text
/plugin install clipy-record@clipy   # a Record with Clipy button above the prompt
/plugin install record@clipy         # the /record command
```
