---
repo: "ohp1x/privyx"
name: "privyx"
description: "AI data privacy gateway: privacy engine + proxy for LLM providers"
readmeQualityOk: true
url: "https://github.com/ohp1x/privyx"
homepage: "https://ohp1x.github.io/privyx/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["anthropic", "llm", "llm-security", "openai", "pii", "privacy", "proxy", "pseudonymization", "python", "security"]
stars: 5
forks: 2
openIssues: 13
closedIssues: 57
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-14T04:34:43Z"
lastCommitAt: "2026-12-29T08:07:57Z"
lastReleaseAt: "2026-09-28T07:36:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 63
maintainers: ["upiksaleh", "codeup-win", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1369283423/21e0b28c-bddc-43d8-ad92-6266968eb6d5"
discussionCount: 0
---

Privyx is a proxy between your tools and an AI provider. It replaces the API
keys, passwords, email addresses, and other sensitive values it detects in a
request with placeholders, and puts the originals back into the reply. The
only thing that changes in your client is its base URL.

## Quick start

Privyx is available as `privyx` on PyPI and needs Python 3.12 or newer.
Install it with [uv](https://docs.astral.sh/uv/) or pip:

```bash
# With uv.
uv tool install privyx       # Install the privyx command globally.
uv add privyx                # Or add it to your project, then use `uv run privyx`.

# With pip.
pip install privyx
```

Or run it without installing, with
[uvx](https://docs.astral.sh/uv/guides/tools/): `uvx privyx` in place of
`privyx` in the commands below. See
[Installation](https://ohp1x.github.io/privyx/guide/installation/) for extras,
Docker, and upgrades.

**With a coding agent.** `privyx run` starts a proxy, launches the tool through
it, and stops the proxy when the tool exits:

```bash
privyx run claude        # Claude Code; also: codex, gemini, opencode, aider, pi
```
