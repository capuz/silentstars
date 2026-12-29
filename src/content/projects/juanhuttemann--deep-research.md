---
repo: "juanhuttemann/deep-research"
name: "deep-research"
description: "Deep research agent for the terminal and browser. Plans a question into sub-topics, researches them in parallel on the web, fact-checks every claim against the pages it read, and writes a cited, auditable report (Markdown/PDF/JSON) you can ask follow-ups about. Any OpenAI-compatible, local or Claude model; free by default via OpenRouter + SearXNG."
readmeQualityOk: true
url: "https://github.com/juanhuttemann/deep-research"
homepage: "https://drsh.app"
language: "Go"
languages: ["Go"]
languagePcts: [82]
topics: ["ai-agent", "citations", "cli", "deep-research", "fact-checking", "firecrawl", "golang", "llm", "local-llm", "openai-compatible"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-25T02:37:41Z"
lastCommitAt: "2026-12-29T17:58:06Z"
lastReleaseAt: "2026-11-29T19:54:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["juanhuttemann"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc827e1ff3772d80adc1fd6288b309cc8f5e56f31ea5084325f789d2f0730e8b/juanhuttemann/deep-research"
---

# drsh: deep research CLI

drsh is a free, open-source deep research CLI for people who need answers they
can check. Ask a question in your terminal, your browser or your coding agent.
It plans the research, reads the web in parallel and saves a cited report as
Markdown, PDF and JSON.

What makes it different: before it writes the report, drsh [checks the
claims](https://drsh.app/docs/fact-checking/) against the text of the pages it
read. A conclusion that fails the check is kept out of the answer, and you can
inspect recorded outcomes and quotes.

```sh
curl -fsSL https://drsh.app/install.sh | bash   # Linux, macOS, WSL2, Termux
drsh demo                                       # inspect a sample report, offline (no key)
drsh setup                                      # choose a model and a search
drsh -p "Can AI agents do real software engineering work yet?"
```

On Windows, use the [PowerShell installer](#quick-install).
