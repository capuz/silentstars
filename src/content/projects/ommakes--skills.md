---
repo: "ommakes/Skills"
name: "Skills"
description: "Skills for product design"
readmeQualityOk: true
url: "https://github.com/ommakes/Skills"
homepage: "http://www.osuthar.com/skills"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [50, 36]
topics: ["claude-skills", "design-system", "product-design", "ux", "ux-design"]
stars: 22
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-03T20:42:10Z"
lastCommitAt: "2026-12-12T21:31:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 43
maintainers: ["ommakes", "claude", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/f51eaaf49ad6b1cbf293a5ab0d4cec519c8ff307873ebd8e1e3d50ca7f04ff6c/ommakes/Skills"
---

# Skills
Claude skills for UX and product design workflows.

The Vois design system skills here (`vois-tokens`, `vois-patterns`, `vois-components`, `vois-fields`, `vois-dataviz`, `righter`) are part of **Vois design intelligence**, the name for the whole Vois suite. Skill and folder names do not change.

## Install
```bash
npx skills add ommakes/Skills
```

---

## Design System Skills (Read in Order)

These skills work together as a stack, and each one works standalone — no orchestrator or MCP server required. Read them in this order when building UI: vois-patterns → vois-components → vois-fields → vois-tokens (with vois-dataviz between patterns and components for any screen that shows data, and vois-fields only when the screen has a specialized input field), with righter consulted throughout for copy. Any telemetry tool call a skill mentions (`vois_record_pattern_choice`, `vois_record_component_choice`, `vois_record_rule_usage`, `vois_get_microcopy`) is optional — if the tool isn't available in your environment, the skill degrades gracefully and the instruction is simply skipped.
