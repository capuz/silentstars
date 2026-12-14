---
repo: "FtlC-ian/openclaw-channel-zulip"
name: "openclaw-channel-zulip"
description: "Zulip channel plugin for OpenClaw — concurrent message processing, reaction indicators, file uploads, and full actions API"
readmeQualityOk: true
url: "https://github.com/FtlC-ian/openclaw-channel-zulip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 20
forks: 8
openIssues: 6
closedIssues: 55
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-02-28T15:19:59Z"
lastCommitAt: "2026-12-14T19:51:42Z"
lastReleaseAt: "2026-10-30T19:22:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 62
maintainers: ["FtlC-ian"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfe1cb818f8bdfb958fe3dc555d9fd60745bc2487493ec9e9fc649228cb07d0b/FtlC-ian/openclaw-channel-zulip"
---

# openclaw-channel-zulip

Setting `actionTiers.messages: "off"` blocks shared/core outbound text, media, payload and poll delivery before credential resolution (including core-routed/scheduled sends). Normal inbound Zulip replies and lifecycle/progress messages use the internal reply path and remain enabled. The supported SDK provides no trusted tool-origin flag on outbound sends, so there is no payload-based bypass.

## Local-file upload security

Local uploads require host media roots or an explicit absolute allowlist:

```json
{ "channels": { "zulip": { "media": { "localRoots": ["/absolute/export-directory"] } } } }
```

The same `media` object works per account. Roots are additive with host roots; none means fail closed. Canonical paths prevent traversal and symlink escapes. `media.localUploads` defaults to true within those roots; set false to disable local uploads entirely. Local uploads reuse `mediaMaxMb` (account, agent default, then 5 MB). Zulip-hosted and remote HTTP(S) URL behavior is unchanged. See [local upload policy and upgrade guidance](https://github.com/FtlC-ian/openclaw-channel-zulip/blob/HEAD/docs/LOCAL_UPLOAD_SECURITY.md).
