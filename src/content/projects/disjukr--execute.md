---
repo: "disjukr/execute"
name: "execute"
description: "wine + kwemu"
readmeQualityOk: true
url: "https://github.com/disjukr/execute"
homepage: "https://execute.rieul.app/"
language: "C"
languages: ["C", "JavaScript"]
languagePcts: [49, 38]
stars: 63
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T05:59:20Z"
lastCommitAt: "2026-12-22T10:28:41Z"
lastReleaseAt: "2026-12-13T06:04:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 43
maintainers: ["disjukr"]
openGraphImageUrl: "https://opengraph.githubassets.com/129dd1ee1e30acb7a4d8dd35de7d4ecf0eea2bbcb0d90766aed41939e750feec/disjukr/execute"
---

# Execute

Execute runs x86 and x86-64 Windows executables in the browser with Wine 11.23, kwemu, and WebAssembly. The runtime is available as [@disjukr/execute](https://github.com/disjukr/execute/blob/HEAD/lib/README.md).

On Windows, run `pnpm dev:chrome` and open the printed local link to try your
installed x64 Chrome on Execute's virtual desktop with a fresh in-memory
profile. It opens DuckDuckGo with public web access. Add `--folder DIR` to
put a copy of a local test folder on the guest desktop.
Use `pnpm dev:chrome --offline` for the local test page. See the
[Windows Chrome walkthrough](https://github.com/disjukr/execute/blob/HEAD/dev/README.md#windows-chrome) for setup, site
options and tests for navigation, text input and relaunch.

Run [the Windows apps desktop](https://github.com/disjukr/execute/blob/HEAD/dev/README.md#windows-apps) with
`pnpm dev:apps` to try local copies of SumatraPDF, Bandizip, BandiView
and Blender on sample files. BandiView conversion and Blender CPU rendering
have separate command-line tests.
