---
repo: "LogBrewCo/cli"
name: "cli"
description: "LogBrew command-line tool: set up an SDK and read issues, traces, and logs from the terminal."
readmeQualityOk: true
url: "https://github.com/LogBrewCo/cli"
homepage: "https://docs.logbrew.co/guides/cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ai-agents", "cli", "error-tracking", "logging", "observability", "rust"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 42
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-06-05T17:02:37Z"
lastCommitAt: "2026-12-10T18:43:48Z"
lastReleaseAt: "2026-06-13T22:05:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 59
maintainers: ["furkanerday", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/838c83acbd45902062e1e24cc7940d3834970d1381c8218e46affb4ecdfd6e70/LogBrewCo/cli"
---

# LogBrew CLI

Public command-line interface for LogBrew. The npm package is `logbrew-cli`,
the crates.io crate is `logbrew-cli`, and the installed command is `logbrew`.

The CLI is built for humans and coding agents: stable JSON output, readable
human output, clear `Next:` recovery steps, and token-safe diagnostics.

## Install or update

For a new package-manager installation:

```bash
cargo install logbrew-cli
npm install -g logbrew-cli@latest
brew trust --formula LogBrewCo/tap/logbrew
brew install LogBrewCo/tap/logbrew
```

To run the CLI once without a global install, use the exact npm package name:

```bash
npx logbrew-cli@latest --version
```

The npm package has no install scripts, so it works when npm blocks install
scripts or runs with `--ignore-scripts`. npm installs the native binary from one
optional platform package: `@logbrew/cli-darwin-arm64`,
`@logbrew/cli-darwin-x64`, `@logbrew/cli-linux-arm64`, `@logbrew/cli-linux-x64`
(glibc), or `@logbrew/cli-win32-x64`. Do not install with `--omit=optional`.

Existing installations do not update themselves. Refresh through the same
package manager before relying on a newly documented setup capability:
