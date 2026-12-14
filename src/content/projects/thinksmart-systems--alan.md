---
repo: "thinksmart-systems/alan"
name: "alan"
description: "Everything is a file. Even an agent. A programmable personal computing environment built on alan9."
readmeQualityOk: true
url: "https://github.com/thinksmart-systems/alan"
homepage: "https://alanworks.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai-agent", "personal-computing", "plan9", "rust", "terminal", "unix"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 130
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-10-23T11:28:28Z"
lastCommitAt: "2026-12-14T09:37:53Z"
lastReleaseAt: "2026-11-24T07:06:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 83
maintainers: ["realmorrisliu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9be68f5dd0b9bd54964a446a20c181bb1fc6eb24c8e3caae387aa17c6b4f8ec5/thinksmart-systems/alan"
---

A programmable personal computing environment built on <code>alan9</code>.

---

```bash
curl -fsSL https://alanworks.app/install.sh | sh   # install signed/notarized binary (macOS/Linux)
alan login            # connect ChatGPT, OpenRouter, Vertex AI, or OpenAI
alan                  # boot a foreground alan9 instance & open the terminal UI
git diff | alan       # pipe stdin for a single task -> stdout
alan update           # update to the latest release
```

Alan is a programmable personal computing environment. The repository is in
early development. Its retained implementation contains:

- alan9 substrate crates for namespaces, mounts, files, descriptors,
  Processes, `/proc`, `/srv`, and file-server composition;
- an Agent Execution Engine that runs the AI Turing-machine loop and projects
  Agent Process state through AgentFS;
- a terminal Shell entry, an Agent renderer and direct management commands.
