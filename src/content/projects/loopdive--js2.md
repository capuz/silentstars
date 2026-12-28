---
repo: "loopdive/js2"
name: "js2"
description: "JavaScript (ECMAScript) ahead-of-time compiler"
readmeQualityOk: true
url: "https://github.com/loopdive/js2"
homepage: "https://js2.loopdive.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["aot-compilation", "compiler", "garbage-collection", "javascript", "typescript", "wasm-gc", "webassembly", "ecmascript"]
stars: 71
forks: 7
openIssues: 0
closedIssues: 31
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-23T11:33:54Z"
lastCommitAt: "2026-12-28T10:35:06Z"
lastReleaseAt: "2026-07-19T00:40:52Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 43
maintainers: ["ttraenkler", "js2-merge-queue-bot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b56bbcb20fbf75f3dcce201cefaf3becc52f1b195130aebb428486808590fd2/loopdive/js2"
fundingLinks: ["GITHUB:https://github.com/loopdive"]
discussionCount: 4
---

# js2wasm

js2wasm compiles JavaScript and TypeScript ahead of time to WebAssembly.
In this checkout, the default compiler builds a typed intermediate representation (IR) of the
whole program. It can store objects in WebAssembly GC or in linear memory.

**Research prototype.** Language coverage is incomplete and APIs can change.
Check [current results](https://github.com/loopdive/js2/blob/HEAD/STATUS.md) and test your program before relying on it.

- [Compile and run a first program](https://github.com/loopdive/js2/blob/HEAD/docs/getting-started.md) in Node.js, a browser or a WASI runtime.
- [Tour the compiler](https://github.com/loopdive/js2/blob/HEAD/docs/compiler.md) from source to two working binaries, with links to the implementation.
- [Choose CLI options](https://github.com/loopdive/js2/blob/HEAD/docs/cli.md) or [troubleshoot a runtime](https://github.com/loopdive/js2/blob/HEAD/docs/running-outside-node.md).
- [Contribute a fix](https://github.com/loopdive/js2/blob/HEAD/CONTRIBUTING.md) and check it against JavaScript.
