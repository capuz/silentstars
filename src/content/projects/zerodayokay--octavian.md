---
repo: "zerodayokay/Octavian"
name: "Octavian"
description: "A brand new memory safe JavaScript engine"
readmeQualityOk: true
url: "https://github.com/zerodayokay/Octavian"
homepage: "https://zerodayokay.github.io/Octavian/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T14:21:11Z"
lastCommitAt: "2026-12-15T15:09:31Z"
lastReleaseAt: "2026-12-14T18:59:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["gervantofryvia", "zerodayokay"]
openGraphImageUrl: "https://opengraph.githubassets.com/179f55da5f3afddbdc0ad469089d3216e5449b23993e59362194a3e15dbf6bc6/zerodayokay/Octavian"
---

A JavaScript, TypeScript and WebAssembly engine written in <a href="https://github.com/zerodayokay/Mk-Lang">Mk</a>.

Run a file with the `octavian` shell, or link the engine into a [Mk](https://zerodayokay.github.io/Octavian/embedding-mk) or [C](https://zerodayokay.github.io/Octavian/embedding-c) program. The shell runs TypeScript directly. The host decides how to load modules, schedule work and stop a script.

**0.5.1-prealpha.7** targets x86-64 Windows, x86-64 Linux, and Apple Silicon (aarch64) macOS. The embedding interfaces and cache formats can change. `Intl` is missing, and the shell doesn't provide Node.js APIs. Check [language coverage](https://zerodayokay.github.io/Octavian/conformance) before trying a larger application.

## Run a file

[Install the shell](https://zerodayokay.github.io/Octavian/install) and save this as `receipt.ts`.

```ts
type Line = { cents: number, quantity: number }

function subtotal(line: Line): number {
  return line.cents * line.quantity
}

const cart = [
  { cents: 425, quantity: 3 },
  { cents: 150, quantity: 1 }
]

print(cart.reduce((sum, line) => sum + subtotal(line), 0))
```

```sh
octavian receipt.ts
```
