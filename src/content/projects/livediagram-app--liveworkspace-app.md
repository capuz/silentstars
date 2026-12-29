---
repo: "livediagram-app/liveworkspace.app"
name: "liveworkspace.app"
description: "Six real-time apps on one free account. Every link opens straight into the work, with everyone already in it."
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
lastCommitAt: "2026-12-29T16:29:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 60
maintainers: ["tommcclean", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/95d699c34539ab80ac40013d49d75c7b10231952b5150d0c877d04981a006bfa/livediagram-app/liveworkspace.app"
discussionCount: 4
---

# liveworkspace

The monorepo for the liveworkspace platform and its products, livediagram, liveplanner, livedocuments,
livedesign, livehuddle and liveknowledge, plus what they share.

Read [docs/structure.md](https://github.com/livediagram-app/liveworkspace.app/blob/HEAD/docs/structure.md) first: it covers what's shared, what each product keeps, and
the order the sharing was done in.

Every product and the platform keeps its specs and blueprints in its own `docs/specs/`
(liveworkspace's are [liveworkspace/docs/specs](https://github.com/livediagram-app/liveworkspace.app/blob/HEAD/liveworkspace/docs/specs/README.md)). A change updates the
spec first, then the blueprint, then the code.

## Working in it

One pnpm workspace and one lockfile, at the root. Node 22+, pnpm via corepack.
