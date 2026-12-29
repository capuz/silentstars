---
repo: "drevops/phptui"
name: "phptui"
description: "Build terminal user interfaces in PHP"
readmeQualityOk: true
url: "https://github.com/drevops/phptui"
homepage: "http://phptui.dev/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["php", "tui"]
stars: 13
forks: 0
openIssues: 18
closedIssues: 106
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-08T00:52:02Z"
lastCommitAt: "2026-12-29T10:06:22Z"
lastReleaseAt: "2026-12-24T00:15:25Z"
status: "thriving"
tags: ["hidden_gem", "funded", "under_pressure"]
healthScore: 96
undervaluedScore: 57
maintainers: ["AlexSkrypnyk", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1292918220/1623d806-d4d1-45c0-b0c2-44f1f955dc0e"
fundingLinks: ["GITHUB:https://github.com/drevops"]
---

---

`drevops/phptui` is a PHP library for panel-based terminal forms. A form is a keyboard-driven questionnaire that collects a set of answers and returns them to your code as typed values. Use it when a PHP program needs to ask several questions, from a person at a terminal or unattended.

- **Declarative form model.** You declare a form with a fluent builder: `Form`, `PanelBuilder` and `FieldBuilder`. A form holds panels of typed fields, and each field has its own options, conditions, derivation rules and behavior.
- **2 collection modes, 1 declaration.** On a terminal, the form runs as a full-screen interactive TUI. Without one, it resolves from a JSON payload, per-field environment variables, discovery rules and defaults.
- **Application-agnostic.** Your code holds the questions and the handlers. The library collects the answers, and your code applies them.
- **Dependency-light.** The library has 1 runtime dependency, a string-transform package.

The preceding recording shows the default look, a padded rounded border. The following recording shows the same form with `Border::None` and `Spacing::Normal`:
