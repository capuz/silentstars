---
repo: "Miragon/bpmn-cli"
name: "bpmn-cli"
description: "Let your AI agent model BPMN like a pro: semantic edits instead of XML, clean auto-layout, linting and PNG renders – all from one CLI. Give it a try 🚀"
readmeQualityOk: true
url: "https://github.com/Miragon/bpmn-cli"
homepage: "https://miragon.github.io/bpmn-cli/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["bpmn", "bpmn-io", "cli", "ai-agents", "bpmn-js", "bpmn-moddle", "camunda", "claude-code", "miragon", "process-automation"]
stars: 32
forks: 1
openIssues: 5
closedIssues: 45
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-10-09T05:48:29Z"
lastCommitAt: "2026-12-14T09:53:39Z"
lastReleaseAt: "2026-10-30T19:33:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 48
maintainers: ["emaarco", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/99dd25d34f9e6f1e78ddd5a10e1f2da1013affb4529c265d2e5e4726527d86d1/Miragon/bpmn-cli"
---

# bpmn-cli

A command line tool and Claude Code plugin your AI agent uses to create, read and change BPMN 2.0 models. Before 1.0, a minor release can change a command, so pin the version ([changelog](https://github.com/Miragon/bpmn-cli/blob/HEAD/CHANGELOG.md)).

## Why

BPMN XML is long and full of coordinates, so an agent that writes it is slow and breaks it. Here the agent names the change; the CLI writes the XML and the drawing and refuses a broken one.

## What you get

- **Fast and cheap.** One command replaces kilobytes of XML; `bpmn show` reads the model as compact text.
- **Your drawing stays.** New elements fit in beside their neighbours; `bpmn layout` redraws only on request ([limits](https://miragon.github.io/bpmn-cli/contract)).
- **A picture to check.** `bpmn render` draws PNG or SVG without a browser, so the agent sees what changed.
- **Ready to deploy.** With `--target camunda7` or `camunda8`, `bpmn validate` checks the engine's deploy rules ([Camunda 7, CIB seven, Operaton and 8](https://miragon.github.io/bpmn-cli/camunda)).
