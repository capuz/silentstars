---
repo: "kenblack322/ai-site-check"
name: "ai-site-check"
description: "Free launch check for any website: dead backends, forms that send nothing, exposed keys, AI crawler access, llms.txt, sitemap and Webflow limits. CLI, MCP server and GitHub Action."
readmeQualityOk: true
url: "https://github.com/kenblack322/ai-site-check"
homepage: "https://misharin.dev/tools/site-check"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["bolt", "lovable", "mcp", "mcp-server", "seo", "supabase", "vibe-coding", "website-audit", "accessibility", "aeo"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-27T12:52:35Z"
lastCommitAt: "2026-12-29T14:35:01Z"
lastReleaseAt: "2026-12-29T13:11:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["kenblack322", "dependabot[bot]", "wilsonccccc"]
openGraphImageUrl: "https://opengraph.githubassets.com/7201e6be2302d42698cc11e0de2ed33b1b3f5bf6d8a9deecd572d261460f921c/kenblack322/ai-site-check"
---

# ai-site-check

**Free launch check for sites built with Lovable, Bolt, v0, Replit, Framer AI, Webflow AI or Cursor. Finds the dead backend, the form that sends nothing and the leaked API key before your customers do.**

CLI and MCP server. Full list of automated checks: https://misharin.dev/tools/checks

**Run it on your preview deployment before merging, not only on production.** See [Check the preview before you ship](#check-the-preview-before-you-ship).

## Install

| Where | Command |
| --- | --- |
| CLI (npx) | `npx ai-site-check yoursite.com` |
| Claude Code plugin | `/plugin install site-check --marketplace kenblack322/ai-site-check` |
| Claude Code MCP (local) | `claude mcp add site-check -- npx -y ai-site-check mcp` |
| Remote MCP, no install | `https://misharin.dev/mcp` |
| Web, nothing to install | https://misharin.dev/tools/site-check |

## Install in your AI

The remote server `https://misharin.dev/mcp` is free, read-only, needs no API key and no sign-in (Streamable HTTP, 11 tools).
