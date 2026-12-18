---
repo: "se-uhd/ai-slop-skill"
name: "ai-slop-skill"
description: "Catch and fix AI slop and inconsistent terminology in documents, papers, and code repositories."
readmeQualityOk: true
url: "https://github.com/se-uhd/ai-slop-skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-07T20:53:25Z"
lastCommitAt: "2026-12-18T22:23:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 43
maintainers: ["sbaltes"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0a3d9cde72d25a173bf2f0295ff10acccb831f62f7c4a9ed9d7b72066209d08/se-uhd/ai-slop-skill"
---

# AI Slop Review Skill

An [Agent Skill](https://agentskills.io/home) bundle that catches AI slop in prose and enforces conventions for clear writing. It works on any text, such as a Markdown draft, documentation, or a blog post, and on the text of a whole repository, including code comments and the messages that a program shows. A glossary of one term for each concept keeps the terminology of a document or a repository consistent. The bundle adds a scientific layer for empirical software engineering papers (e.g., voice and tense, statistical reporting per APA/IEEE/ACM, citations) and a LaTeX layer for LaTeX source (e.g., BibTeX, `\citeauthor`, `% GROUNDING`). Both layers load automatically for `.tex` source, and `--scientific` opts a non-LaTeX manuscript into the scientific layer. Optional layers apply rules based on ASD-STE100 Simplified Technical English (`--ste`) and core advice from *Writing with Style: The Economist Guide* (`--economist`) to any input. Agent Skills is an open standard originally developed by Anthropic and now read by Claude Code, Cursor, GitHub Copilot, OpenAI Codex, and pi, among others. The [client list](https://agentskills.io/clients) lists the rest.
