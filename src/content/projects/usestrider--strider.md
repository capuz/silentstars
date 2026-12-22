---
repo: "usestrider/strider"
name: "strider"
description: "Browser automation for Effect: scripts, tests and agents that drive Chromium, Firefox or WebKit."
readmeQualityOk: true
url: "https://github.com/usestrider/strider"
homepage: "https://usestrider.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ai-agents", "browser-automation", "chrome-devtools-protocol", "e2e-testing", "effect", "effect-ts", "typescript", "webdriver-bidi", "webkit"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-20T04:22:30Z"
lastCommitAt: "2026-12-22T09:40:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 49
maintainers: ["usestrider-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1426490493/b411b7b4-132e-42bb-9a10-9a65e95d37a4"
---

# Strider

Browser automation for [Effect](https://effect.website): scripts, tests, and agents that drive Chromium, Firefox, or
WebKit. Strider speaks each browser's protocol directly (the Chrome DevTools Protocol, WebDriver BiDi, and WebKit's
inspector protocol), so it drives browsers as they're installed, with no driver or patched build beside them.

**Documentation: [usestrider.dev](https://usestrider.dev)**

```sh
pnpm add @usestrider/browser effect @effect/platform-node
```

```ts
import { NodeServices } from "@effect/platform-node"
import { Browser, Expect } from "@usestrider/browser"
import { Chromium } from "@usestrider/browser/chromium"
import { Effect, Layer } from "effect"

const BrowserLive = Chromium.layer({
  executablePath: "/usr/bin/chromium"
}).pipe(
  Layer.provide(NodeServices.layer)
)

const program = Effect.scoped(Effect.gen(function*() {
  const page = yield* Browser.newPage()
  yield* page.goto("https://shop.example.com")
  yield* page.getByRole("button", {
    name: "Add to cart"
  }).click()
  yield* page.getByText("1 item").pipe(Expect.toBeVisible)
})).pipe(Effect.provide(BrowserLive))
```
