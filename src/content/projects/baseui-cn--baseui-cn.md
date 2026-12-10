---
repo: "baseui-cn/baseui-cn"
name: "baseui-cn"
description: "Base UI components for React (shadcn-style) — fixes Drawer, Select, Toast and overlay/focus issues."
readmeQualityOk: true
url: "https://github.com/baseui-cn/baseui-cn"
homepage: "https://www.baseui-cn.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [69]
topics: ["base-ui", "component-library", "design-system", "frontend", "headless-ui", "nextjs", "open-source", "react", "shadcn", "tailwindcss"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-21T18:18:08Z"
lastCommitAt: "2026-12-10T18:45:48Z"
lastReleaseAt: "2026-03-25T06:19:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["jasswhiteleaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd913e2a3b80f5dc7b066c0211264019feffe4fdc3845838647880f934312646/baseui-cn/baseui-cn"
---

# baseui-cn

**Base UI components. One command install.**

A component registry built exclusively on [`@base-ui/react`](https://base-ui.com) with shadcn-style developer experience. 50+ accessible, Tailwind-styled components — copy into your project and own the code.

```bash
npx baseui-cn init
npx baseui-cn add drawer select combobox
```

[Documentation](https://baseui-cn.com) · [Component list](https://baseui-cn.com/docs/components/button) · [llms.txt](https://baseui-cn.com/llms.txt)

---

## Why

shadcn/ui mixes Radix UI, Vaul, Sonner, and cmdk — different portal and focus systems that conflict when composed. Select inside a Drawer breaks focus. Closing a Sonner toast dismisses the Drawer. Combobox portals render behind overlays.

baseui-cn uses **Base UI exclusively**. Every overlay, floating element, and interactive primitive shares one system:

- **Select inside Drawer** → works correctly
- **Toast inside Drawer/Dialog** → closing toast doesn't close the parent
- **Combobox inside any overlay** → no workaround needed
- **One dependency** to update, one API to learn, smaller bundles
