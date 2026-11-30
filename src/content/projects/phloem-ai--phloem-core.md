---
repo: "Phloem-AI/Phloem-Core"
name: "Phloem-Core"
description: "AI-Native Plugin Harness for Web-testing locally."
readmeQualityOk: true
url: "https://github.com/Phloem-AI/Phloem-Core"
homepage: "https://phloem-ai.netlify.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 15
forks: 1
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-10T14:43:07Z"
lastCommitAt: "2026-11-30T19:27:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["Qasim-Hassan"]
openGraphImageUrl: "https://opengraph.githubassets.com/e714295fe8f4bf1afafad86f6c7a6baac0cfac9a0a4419605036725c3fab039e/Phloem-AI/Phloem-Core"
---

Phloem-AI is a CLI Agent that performs runtime AI-assisted verification on web based applications.
The CLI owns the interactive agent and TUI; there is no MCP transport.

## Requirements and installation

Phloem requires Node.js 22.19 or newer. Install the package and Playwright's
Chromium browser with:

```sh
npm install -g phloem-ai
```

Start the Phloem agent:

```sh
phloem-ai
```

On startup, Phloem checks the operating-system credential manager for a saved
auth token. If none is found, it prompts:

```text
Sign up at https://phloem-ai.netlify.app and paste your auth token here:
```

Create an account and copy your auth token from the website. The CLI input is
hidden while you paste. Phloem stores the token in the OS credential manager
(Windows Credential Manager, macOS Keychain, or Linux Secret Service), then
starts the agent. Later launches reuse the saved token. Run `phloem-ai login`
to replace it, or `phloem-ai logout` to remove it.

On Linux, a Secret Service provider must be installed and unlocked.

You can also run it without a global install:

```sh
npx -y phloem-ai
```
