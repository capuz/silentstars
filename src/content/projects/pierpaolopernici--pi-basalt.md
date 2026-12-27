---
repo: "PierpaoloPernici/pi-basalt"
name: "pi-basalt"
description: "Pi. Powered by Basalt."
readmeQualityOk: true
url: "https://github.com/PierpaoloPernici/pi-basalt"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agent", "basalt", "coding-agent", "llm", "local-lllm", "model-discovery", "nodejs", "openai-compatible", "pi-coding-agent", "pi-extension"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-25T09:19:46Z"
lastCommitAt: "2026-12-27T16:46:25Z"
lastReleaseAt: "2026-12-27T16:46:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 45
maintainers: ["PierpaoloPernici"]
openGraphImageUrl: "https://opengraph.githubassets.com/359aabb6731449099dedee100e9209bd5c82243f4a4d428399c4d30dcc756001/PierpaoloPernici/pi-basalt"
---

# pi-basalt

Connect [Pi](https://pi.dev) to local or remote Basalt servers. Pi discovers their models and makes them available in `/model` without manual edits to `models.json`.

## Features

- Browse models across servers and see which ones are loaded, sleeping or available to load.
- Switch models, load them in the background and track progress in Pi.
- Check GPU memory, temperature and utilization alongside model status.
- Inspect context limits, image and video support, and reasoning options.
- Reference credentials through environment variables or local commands.

## Installation

You need [Pi](https://pi.dev), Node.js **22.18 or later**, and a running Basalt server. The extension has no external runtime dependencies.

Install the [npm package](https://www.npmjs.com/package/pi-basalt) from your terminal. You can also find it in the [Pi package directory](https://pi.dev/packages/pi-basalt).

```bash
pi install npm:pi-basalt
```

You can also install from [GitHub](https://github.com/PierpaoloPernici/pi-basalt) with `pi install git:github.com/PierpaoloPernici/pi-basalt`. Add `-l` to install the extension only for the current project.
