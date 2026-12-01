---
repo: "blowhorn-ai/blowhorn-mcp"
name: "blowhorn-mcp"
description: "Blowhorn MCP server launcher and listings: let your AI assistant draft and schedule posts with Blowhorn"
readmeQualityOk: true
url: "https://github.com/blowhorn-ai/blowhorn-mcp"
homepage: "https://blowhorn.ai/docs/reference/mcp-server/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["agent-skills", "claude-code-plugin", "cursor-plugin", "gemini-cli-extension", "macos", "mcp", "mcp-server", "model-context-protocol", "social-media", "blowhorn"]
stars: 10
forks: 5
openIssues: 12
closedIssues: 13
watchers: 0
contributors: 35
recentReleases: 10
createdAt: "2026-10-30T13:48:35Z"
lastCommitAt: "2026-12-01T21:51:48Z"
lastReleaseAt: "2026-11-28T22:03:30Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 62
maintainers: ["yi-nuo426", "hortison", "leecalcote"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1439788561/f46a4c20-01bb-455e-9fbd-b0ba179b0ec4"
---

# Blowhorn MCP Server

[Blowhorn](https://blowhorn.ai/) is an AI-native social media manager. Connect
your MCP client to the hosted server at <https://mcp.blowhorn.ai>. `https://mcp.blowhorn.ai/mcp` still works for setups saved before December 2026. It is
streamable HTTP. You sign in with your Blowhorn account through OAuth, and
the client registers itself, so there is no key to copy and nothing to run
on your own computer.

The hosted server lists 14 tools at Cloud 1.0.405 and later. Ten read:
`getConnections`, `getEvents`, `getContentItem`, `listContentItems`,
`listSchedules`, `getScheduleById`, `getPlatformSessions`,
`getMediaAssetQuota`, `listMediaAssets` and `getMediaAsset`. An agent can
review your connected profiles, your activity, your content, your schedules,
where each social account is signed in and your uploaded media. Four write,
and need the `content:write` scope: `insertContentItem` and
`updateContentItem` save content, which then goes out on your own schedule
from the Blowhorn desktop app, and `createMediaAsset` and `completeMediaAsset`
upload an image or video (see [Upload images and video](#upload-images-and-video)).
