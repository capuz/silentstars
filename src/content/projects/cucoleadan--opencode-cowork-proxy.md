---
repo: "cucoleadan/opencode-cowork-proxy"
name: "opencode-cowork-proxy"
description: "Minimal Cloudflare Worker that routes Claude Desktop/Cowork to OpenCode Zen and Go models"
readmeQualityOk: true
url: "https://github.com/cucoleadan/opencode-cowork-proxy"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["claude-code", "claude-cowork", "cloudflare-workers", "open-source", "opencode"]
stars: 51
forks: 40
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-04T12:13:00Z"
lastCommitAt: "2026-12-18T09:57:32Z"
lastReleaseAt: "2026-12-18T09:57:47Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 75
undervaluedScore: 26
maintainers: ["chillibot-chillital", "cucoleadan"]
openGraphImageUrl: "https://opengraph.githubassets.com/15da3418c54a96b828a2884376252c73a85a4cf74c2ba6d748d3652d31ed3556/cucoleadan/opencode-cowork-proxy"
---

# OpenCode Cowork Proxy Worker

This project lets Claude use OpenCode Go models, and some OpenCode Zen models.

Claude normally speaks the Anthropic API format. OpenCode Go mostly speaks OpenAI-compatible API format. This small Cloudflare Worker sits in the middle and translates between them.

I covered how to set this up in Claude in [How to Use Claude Code for Free with OpenCode](https://vibestacklab.substack.com/p/how-to-use-claude-code-for-free-with).

### Image / Vision Support

When you attach an image in Claude Code and send it through this proxy, the request is automatically routed to **DeepSeek V4.1 Flash 1214** (`deepseek-v4.1-flash`), a vision-capable model available on both OpenCode Go and OpenCode Zen. This happens transparently: the proxy detects image blocks in your request, translates them to OpenAI's image format, and overrides the model to DeepSeek V4.1 Flash so the model can actually see the image.

No configuration needed. It works as long as you have an OpenCode Go or Zen subscription.
