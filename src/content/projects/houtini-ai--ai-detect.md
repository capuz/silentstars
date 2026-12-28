---
repo: "houtini-ai/ai-detect"
name: "ai-detect"
description: "AI Detect from the Houtini team:  - A local AI-content detector built on DeBERTa-v3, the RAID benchmark's top-ranked model. It scores copy sentence by sentence and tells you why each line reads as machine-written, with a plain rewrite. Runs offline after the first model download, as a CLI or an MCP server."
readmeQualityOk: true
url: "https://github.com/houtini-ai/ai-detect"
homepage: "https://houtini.com/articles/local-ai-text-detection-setup/"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["ai-detection", "claude", "content", "deberta", "ai-text-detector", "mcp", "mcp-server", "model-context-protocol", "nlp", "python"]
stars: 30
forks: 7
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-07-25T13:17:39Z"
lastCommitAt: "2026-12-28T16:15:28Z"
lastReleaseAt: "2026-11-25T11:22:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 40
maintainers: ["richyBaxter"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9ba8cd4ed80f3a72069a877048c48372aad0dc9a5ff65ab4ddfb666f9a53d99/houtini-ai/ai-detect"
---

# ai-detect - an AI text detector that runs on your own machine

I built ai-detect because I wanted to see, sentence by sentence, what AI detectors react to in my own published work. I didn't want to paste that work into somebody else's website to find out. So it runs open detector models locally, and the text you scan never leaves your machine.

You get a verdict for the whole document, a score for every sentence, the patterns behind the flagged ones, and a separate list of page-level "structure and style" tells (habits that are common in machine-written copy). There are three ways in: a command-line tool, an MCP server for Claude, and a web dashboard on 127.0.0.1. It's MIT licensed.

That's a five-model scan of one web page, made on 28 Dec 2026. It's there to show you the tool, and it isn't a finding about the article or whoever wrote it.

## How far to trust a score

Every model here is strong on passages and weak on single sentences.
