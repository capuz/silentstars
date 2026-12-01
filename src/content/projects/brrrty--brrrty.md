---
repo: "brrrty/brrrty"
name: "brrrty"
description: "Eleventy, but make it go brrr."
readmeQualityOk: true
url: "https://github.com/brrrty/brrrty"
homepage: "https://brrrty.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 11
forks: 0
openIssues: 26
closedIssues: 46
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T17:44:03Z"
lastCommitAt: "2026-12-01T11:59:03Z"
lastReleaseAt: "2026-11-18T03:23:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 55
maintainers: ["brrrty[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/791c1171e38d85432f174cc16f37a5a5a405163497133b7554e481a8ab0f1ca7/brrrty/brrrty"
---

Brrrty is a static site generator written in Rust that builds your existing 11ty site, with byte-compatible output, in a fraction of the time. Templates, Markdown and data stay as they are. The config moves to a small Rhai script, and `brrrty init` writes most of it for you.

## Running in production

- [brrrty.com](https://brrrty.com/) is built with Brrrty, from [`site/`](https://github.com/brrrty/brrrty/blob/HEAD/site/) in this repo.
- [joshtronic.com](https://joshtronic.com/), a 2,272-file blog, is built with Brrrty in GitLab CI on every push. It moved over from 11ty with no changes to its templates, and its output was compared file by file with 11ty's before the switch.

It's early (0.1.x), so try it on a copy of your site first. `brrrty doctor --verify` builds the site with both and tells you whether every file matches.

## Try it on your site

In your 11ty site's folder:

```sh
npx brrrty init      # adds brrrty to package.json, ports your config to brrrty.config.rhai
npm install
npx brrrty doctor    # lists anything that keeps a page from building, with file and line
npm run build
```
