---
repo: "hanzoai/ui"
name: "ui"
description: "React component library for AI applications"
readmeQualityOk: true
url: "https://github.com/hanzoai/ui"
homepage: "https://ui.hanzo.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["design-system", "react", "shadcn", "tailwindcss", "ui-components"]
stars: 25
forks: 16
openIssues: 1
closedIssues: 8
watchers: 2
contributors: 93
recentReleases: 4
createdAt: "2023-08-12T07:57:06Z"
lastCommitAt: "2026-12-16T08:11:51Z"
lastReleaseAt: "2026-11-07T06:36:08Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 97
undervaluedScore: 77
maintainers: ["zeekay", "Darkhorse7stars", "jamessburnss1313-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/42e5dffffdb8b9fd3bcc94a6ec0d282df5946cb90547f3587ec184a132e33c2b/hanzoai/ui"
fundingLinks: ["GITHUB:https://github.com/hanzoai"]
---

# @hanzo/ui

**The React component library for AI applications.** 157 components on one
substrate, so the same import runs on web, native and desktop.

## One substrate

Every component renders through [`@hanzo/gui`](https://github.com/hanzoai/gui)
primitives on the `@hanzo/tokens` scale. No Radix, no Tailwind, no utility
classes — style props and `$` tokens, which is what lets one import serve React,
React Native (Expo) and Tauri.

Other frameworks are their own packages, because a theme does not port:
[`@hanzo/svelte`](https://www.npmjs.com/package/@hanzo/svelte) for Svelte 5.

## Quick start

```bash
pnpm add @hanzo/ui
```

```tsx
import { Hanzo, Button, Card, CardHeader, CardTitle, CardContent, Input } from '@hanzo/ui'

export function App() {
  return (
    <Hanzo>
      <Card>
        <CardHeader><CardTitle>Welcome</CardTitle></CardHeader>
        <CardContent>
          <Input placeholder="Enter text…" />
          <Button>Submit</Button>
        </CardContent>
      </Card>
    </Hanzo>
  )
}
```

`<Hanzo>` is the whole setup — it carries the gui config, the theme and the
stylesheet. There is no CSS import and no generator step.
