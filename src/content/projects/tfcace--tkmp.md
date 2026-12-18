---
repo: "tfcace/tkmp"
name: "tkmp"
description: "Live markdown previewer for Rex: Mermaid diagrams (via Pele) and big-type headings over the kitty graphics protocol"
readmeQualityOk: true
url: "https://github.com/tfcace/tkmp"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["kitty-graphics-protocol", "markdown", "markdown-viewer", "mermaid", "rex", "rust", "terminal"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T18:58:49Z"
lastCommitAt: "2026-12-18T22:23:04Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 10
maintainers: ["tfcace"]
openGraphImageUrl: "https://opengraph.githubassets.com/f57d516370d3649a91f3229a08bde8e19635e5545c242c370114ef27d4d8f93d/tfcace/tkmp"
---

# tkmp

> **Note**
>
> This project is vibe-coded with ❤️ Guided by a human.

A live markdown previewer for Rex and other terminals that speak the kitty graphics protocol. Run it in a split next to whatever is writing the file (you, an editor or an agent) and it re-renders on every save.

```sh
rex split -- tkmp plan.md
```

What makes it different from glow and mdcat:

- **Mermaid diagrams as real images.** [Pele](https://pele.run) lays them out (its bundle is embedded in the binary and runs in QuickJS), and resvg rasterizes them.
- **Big-type headings.** H1 and H2 are drawn in Inter Display, exactly 3 and 2 rows tall, so a long plan has visible structure.
- **Colors from your terminal.** tkmp asks the terminal for its foreground, background and palette at startup, and draws diagrams with those colors on a transparent background.
- **Built to keep up with agents.** Blocks are hashed, so a save only redraws what changed. Changed blocks get a mark in the gutter for 1.5 s. `G` follows the end of the file like `tail -f`, and scroll position stays put when text is inserted above you.
