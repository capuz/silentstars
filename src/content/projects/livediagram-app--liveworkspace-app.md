---
repo: "livediagram-app/liveworkspace.app"
name: "liveworkspace.app"
description: "liveworkspace.app mono repository containing all of its Apps"
readmeQualityOk: true
url: "https://github.com/livediagram-app/liveworkspace.app"
homepage: "https://www.liveworkspace.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["collaborate", "diagram", "whiteboard", "workspace", "3d-model", "boards", "infographics", "knowledgebases", "planning", "slide-decks"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 72
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-29T07:46:57Z"
lastCommitAt: "2026-12-19T16:08:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["tommcclean", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f53f52ea051db4c5ea70d44b9617364b632a380250fd2e79ff3d8400b03bd855/livediagram-app/liveworkspace.app"
discussionCount: 4
---

# liveworkspace

The monorepo for the liveworkspace platform and its six products, livediagram, liveplanner, livedocuments,
livedesign, livehuddle and liveknowledge, plus what they share.

Read [docs/structure.md](https://github.com/livediagram-app/liveworkspace.app/blob/HEAD/docs/structure.md) first: it covers what's shared, what each product keeps, and
the order the sharing was done in.

Every product and the platform keeps its specs and blueprints in its own `docs/specs/`
(liveworkspace's are [liveworkspace/docs/specs](https://github.com/livediagram-app/liveworkspace.app/blob/HEAD/liveworkspace/docs/specs/README.md)). A change updates the
spec first, then the blueprint, then the code.

## Working in it

One pnpm workspace and one lockfile, at the root. Node 22+, pnpm via corepack.
