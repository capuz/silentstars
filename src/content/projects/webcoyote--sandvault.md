---
repo: "webcoyote/sandvault"
name: "sandvault"
description: "Run AI agents isolated in a macOS user account and sandbox-exec. Configured to run Claude, OpenAI, Antigravity, Pi, Muse, and more."
readmeQualityOk: true
url: "https://github.com/webcoyote/sandvault"
homepage: "https://sandvault.codeofhonor.com"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [60, 33]
topics: ["claude-code", "macos", "sandbox", "openai-codex"]
stars: 472
forks: 33
openIssues: 3
closedIssues: 57
watchers: 5
contributors: 12
recentReleases: 10
createdAt: "2025-09-12T07:17:45Z"
lastCommitAt: "2026-12-17T05:14:22Z"
lastReleaseAt: "2026-12-08T09:22:32Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["webcoyote"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ad206b079fd376ae500b7d9e37e2bef1f01df10759f720df0707a2ae62962f5/webcoyote/sandvault"
discussionCount: 0
---

·
  ·

> **Note**
>
> This documents `sv2` (sandvault 2). For information about the previous version (`sv`), see [README-SV1.md](https://github.com/webcoyote/sandvault/blob/HEAD/README-SV1.md).

- **AI integration** - Claude, Codex, Gemini, OpenCode, Pi, Muse, Antigravity, and [Herdr](https://herdr.dev) agent multiplexer
- **Web automation** - sandboxed Chrome, Lightpanda and Moli browsers
- **iOS simulation** - develop and test iOS apps inside the sandbox
- **Fast context switching** - No VM or container overhead; instant user switching
- **Defense in depth** - Built on macOS limited user account + Apple's `sandbox-exec`

## Quick Links

1. Run [Browser Automation](#a-browser-in-the-sandbox) from within the sandbox that can be used for testing web interactions.
1. Run [iOS Simulator Automation](#an-ios-simulator) from within the sandbox that can be used for iOS app testing.
1. To run `xcodebuild` or `swift` see [Sandboxing xcodebuild and swift](#Sandboxing-xcodebuild-and-swift) for details.
1. It's not possible to run GUI applications from within the sandbox; see [Running GUI Applications](#Running-GUI-Applications) for details.
