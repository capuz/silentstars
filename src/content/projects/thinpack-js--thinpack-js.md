---
repo: "thinpack-js/thinpack.js"
name: "thinpack.js"
description: "Node.js apps as one executable. Hello World on Linux x64: 3.9 MiB (Thinpack/QuickJS), 104.1 MiB (Bun), 143.7 MiB (Node SEA)."
readmeQualityOk: true
url: "https://github.com/thinpack-js/thinpack.js"
homepage: "https://thinpack.dev"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [68, 30]
topics: ["bundler", "executable", "nodejs", "quickjs", "rust", "single-file", "cli", "typescript", "vercel-pkg-alternative"]
stars: 12
forks: 3
openIssues: 7
closedIssues: 107
watchers: 1
contributors: 3
recentReleases: 6
createdAt: "2026-11-17T07:28:20Z"
lastCommitAt: "2026-12-05T19:20:17Z"
lastReleaseAt: "2026-12-05T17:55:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["0x5457", "dependabot[bot]", "buttercannfly"]
openGraphImageUrl: "https://opengraph.githubassets.com/d53c681b0d188eb493ea75a3a7797169bcd8849c862017d6c54332cd0377ea99/thinpack-js/thinpack.js"
discussionCount: 0
promoted: true
postedAt: "2026-11-27T16:38:49.629Z"
---

## Quick start

On macOS or Linux, run this in a new directory:

```sh
curl -fsSL https://raw.githubusercontent.com/thinpack-js/thinpack.js/main/scripts/install.sh | sh
printf '%s\n' 'console.log("Hello from Thinpack!")' > hello.js
"$HOME/.local/bin/thinpack" pack hello.js -o hello
./hello
```

On Windows x64, extract the [matching release archive](https://github.com/thinpack-js/thinpack.js/releases/latest), then run this in the extracted directory:

```powershell
'console.log("Hello from Thinpack!")' | Set-Content -Encoding Ascii hello.js
.\thinpack.exe pack hello.js -o hello.exe
.\hello.exe
```

Both print `Hello from Thinpack!`. Replace `hello.js` with your app's entry point. Pack on
the target OS and architecture, keep the installed runtime files together, and distribute the
output executable.

A release includes a [link kit](https://github.com/thinpack-js/thinpack.js/blob/HEAD/docs/link-kit.md) for its target and JavaScript engine.
Plain `thinpack pack` links the built-ins your app uses. Linux GNU releases specify a
glibc minimum, and the installer selects the static QuickJS release on older Linux systems.
