---
repo: "jangtrinh/design-os-generative-ui"
name: "design-os-generative-ui"
description: "Sub-50ms Real-Time Generative UI engine powered by Laya-MLX and TypeSafe JEV Cascade Router"
readmeQualityOk: true
url: "https://github.com/jangtrinh/design-os-generative-ui"
homepage: "https://jangtrinh.github.io/design-os-generative-ui/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-agents", "apple-silicon", "design-os", "generative-ui", "mlx", "realtime-ui", "typesafe"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-25T00:37:03Z"
lastCommitAt: "2026-12-26T11:59:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 23
maintainers: ["jangtrinh"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ec31d2b910bdecd07a136bf72c5d581cdfc8eb20734706afe6afc9d7cb2c8fd/jangtrinh/design-os-generative-ui"
---

# DESIGN:OS Generative UI (`design-os-generative-ui`)

**Turn a sentence into a React screen built only from components you approved.**

You pass a prompt. The library picks widgets from a catalog, returns a small JSON spec, checks every widget's props with Zod, and renders the result with React. No model writes HTML, JSX or CSS, so the screen always uses your components.

---

## Why this exists

Many generative UI tools ask a language model to write markup. The output can be slow, can break your layout, and has to be treated as untrusted code. This library asks a model for one thing only: which widget and which layout fit the prompt.

| Question | When a model writes markup | With this library |
| :--- | :--- | :--- |
| What does the model return? | HTML or JSX | The id of a widget in your catalog and a layout name |
| What if the answer is wrong? | The page can break | The next layer decides, or an error box names the bad field |
| Whose components appear? | Whatever the model writes | Yours |
| Where do the figures come from? | The model may invent them | **Your app.** The spec holds sample data until you replace it |

---
