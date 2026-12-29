---
repo: "minorun365/claude-code-japanese-guard"
name: "claude-code-japanese-guard"
description: "A Claude Code Stop hook that makes Claude rewrite its response in Japanese when the response switches to English."
originalDescription: "応答が英語になったら日本語で書き直させる Claude Code の Stop hook"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/minorun365/claude-code-japanese-guard"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["claude-code", "claude-code-hooks", "claude-opus", "japanese"]
stars: 321
forks: 8
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-25T14:31:28Z"
lastCommitAt: "2026-12-29T08:06:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 9
maintainers: ["minorun365", "zunda-pixel"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e987e9c21668a1479503c7475bdc3f4ac52402e8ed97a37af7e35977569124d/minorun365/claude-code-japanese-guard"
---

# Japanese OK

A Stop hook that makes Claude Code rewrite its response in Japanese when the response switches to English.

When using Claude Opus 5.5, even if you instruct it in Japanese, the report may come back in English after a long task or right after reading English tool output. Writing "respond in Japanese" in CLAUDE.md did not prevent this, so I built a hook that mechanically inspects the body text at the end of each turn.

## How it works

At the end of a turn, the hook counts the ASCII letters and Japanese characters in the text Claude wrote during that turn. If the ASCII letters exceed three times the Japanese characters, it blocks the stop and sends the response back to be rewritten in Japanese. Sending back happens at most once per turn, so if the rewrite is also in English, the turn ends there.

The hook inspects the following three things:

- The final answer written after the last tool call
- Interim reports written between tool calls that are multi-line or long paragraphs
- The summary, questions, and buttons in the "next step" display area that the `wrap_up` tool outputs in the desktop app
