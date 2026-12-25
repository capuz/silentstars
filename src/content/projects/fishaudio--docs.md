---
repo: "fishaudio/docs"
name: "docs"
description: "Official documentation for products, services, and projects by Fish Audio"
readmeQualityOk: true
url: "https://github.com/fishaudio/docs"
homepage: "https://docs.fish.audio"
language: "MDX"
languages: ["MDX"]
languagePcts: [91]
topics: ["api", "docs", "fish-audio", "sdk", "tts"]
stars: 11
forks: 30
openIssues: 1
closedIssues: 16
watchers: 0
contributors: 33
recentReleases: 0
createdAt: "2025-11-05T06:14:13Z"
lastCommitAt: "2026-12-25T02:56:06Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 90
maintainers: ["lumpinif", "fishaudio-bot", "shinobu-kocho-x"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f8f24fbc3edaaeda924c478dc23c8876f43ee11543085d91dd699d1cbfca92a/fishaudio/docs"
---

# Fish Audio Documentation

This repository contains the source for [Fish Audio's documentation](https://docs.fish.audio).

Fish Audio is an AI platform for voice generation, voice cloning, and audio storytelling. Our technology enables natural-sounding voices for applications across gaming, education, content creation, accessibility, and more.

## Contributing

We welcome contributions! See our [contributing guide](https://docs.fish.audio/contributing) for details on:

- Reporting bugs
- Suggesting enhancements
- Submitting pull requests
- Improving documentation

## Local Development

```bash
npm install
npm run dev
```

### CLI reference

With the target [Fish Audio CLI release](https://github.com/fishaudio/fish-audio-cli/releases) on your PATH, run the following offline checks from the docs root. Edit the introduction above the generated marker in `cli/reference.mdx`. The index below it comes from the installed binary's `--help`.

```sh
fa --version
node scripts/cli-reference.mjs
node scripts/cli-reference.mjs --check
node scripts/sdk-reference/check.mjs cli/*.mdx
node scripts/cli-examples-check.mjs
node --test scripts/cli-examples-check.test.mjs
```
