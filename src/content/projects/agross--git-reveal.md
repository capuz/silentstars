---
repo: "agross/git-reveal"
name: "git-reveal"
description: "git slides — http://agross.github.io/git-reveal"
readmeQualityOk: true
url: "https://github.com/agross/git-reveal"
language: "CSS"
languages: ["CSS", "Vue", "JavaScript"]
languagePcts: [43, 30, 22]
stars: 12
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 241
recentReleases: 0
createdAt: "2014-11-18T17:38:13Z"
lastCommitAt: "2026-12-15T09:51:51Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 74
undervaluedScore: 32
maintainers: ["agross", "agross-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a0cec746704c9cda7fba9df683ef3386fcd6765e9d7f82681392dc31976273a/agross/git-reveal"
---

# Git training in Slidev

Run these commands from the repository root using the Node version in `.node-version`.

```sh
npm ci
npm run dev
```

Open the URL printed by Slidev. Its MCP endpoint is available at `/__mcp`.
Run `npm run build` to generate the static site in `dist/`.

Each push to `gh-pages` builds and publishes the [presentation](https://agross.github.io/git-reveal/)
through GitHub Actions. Run `npm run build -- --base /git-reveal/` to reproduce
the Pages build locally.

Both commands render each `.gv` file under `public/images/` to a sibling `.svg`.
The pinned `@viz-js/viz` package includes Graphviz 16.1.0. The renderer restores
fractional SVG viewBoxes and the original baselines of single-run Courier table
rows. Check table labels, branch labels and arrow routing when upgrading.
The dev server watches for changes to the sources.
Run `npm run graphviz` to regenerate the diagrams without starting Slidev.
Edit the `.gv` files and commit the corresponding SVG changes alongside them.

Left and right select topics. Up and down move inside a topic. Space steps through
every slide. Press O for the grid. Click a Git version badge to switch commands.
