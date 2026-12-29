---
repo: "WilsonNet/vinland-ui"
name: "vinland-ui"
description: "Utility-first UI framework for Odin: Tailwind-style classes, design tokens, crisp GPU text, agent-drivable via CLI"
readmeQualityOk: true
url: "https://github.com/WilsonNet/vinland-ui"
homepage: "https://wilsonnet.github.io/vinland-ui/"
language: "Odin"
languages: ["Odin", "MDX"]
languagePcts: [59, 29]
topics: ["gui", "odin", "tailwindcss", "ui-framework", "vulkan"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-20T23:38:39Z"
lastCommitAt: "2026-12-29T13:51:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 40
maintainers: ["WilsonNet"]
openGraphImageUrl: "https://opengraph.githubassets.com/606f366640ef1eea8ce048f44a8603e0368164550eb8d00b064a28b092187f0f/WilsonNet/vinland-ui"
---

# vinland-ui

A utility-first UI framework for [Odin](https://odin-lang.org). Write UI in Odin, style it with
Tailwind CSS class names that resolve through design tokens, and let a small GPU renderer draw it
at your display's real pixel density.

> Full-resolution interactive tour: [`docs/showroom-demo.mp4`](https://github.com/WilsonNet/vinland-ui/blob/HEAD/docs/showroom-demo.mp4) (`1280×800`, ~15s at 24 fps)

| Light mode (`showcase`) | Dark mode (`forms`) |
|---|---|
|  |  |

| Vector canvas & charts | Game UI (bevels & textures) |
|---|---|
|  |  |

```odin
if ui.div("flex items-center gap-4 rounded-xl bg-white p-6 shadow-lg ring-1 ring-gray-950/5 dark:bg-gray-900") {
    ui.icon(IC.sparkles, "size-6 text-violet-500")
    if ui.div() {
        ui.text("Ship it natively", "font-semibold text-gray-950 dark:text-white")
        ui.text("One binary, no webview, sharp text.", "text-sm text-gray-500")
    }
    if ui.button("Get started", "ml-auto rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-500") {
        start()
    }
}
```
