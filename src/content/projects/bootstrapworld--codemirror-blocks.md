---
repo: "bootstrapworld/codemirror-blocks"
name: "codemirror-blocks"
description: "A library for building language-specific, CodeMirror-friendly editors that are a11y-friendly."
readmeQualityOk: true
url: "https://github.com/bootstrapworld/codemirror-blocks"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["programming", "blocks", "codemirror", "editor", "ide", "education"]
stars: 29
forks: 11
openIssues: 6
closedIssues: 276
watchers: 8
contributors: 16
recentReleases: 0
createdAt: "2015-12-03T17:38:13Z"
lastCommitAt: "2026-12-05T12:21:06Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 61
maintainers: ["schanzer", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/31992964db12a3fcef9d95e3f6da3902edff15372320a31d7491370ebf52cfdf/bootstrapworld/codemirror-blocks"
---

# codemirror-blocks

codemirror-blocks edits programs as visual blocks, in the browser. It is built on
[CodeMirror 6](https://codemirror.net/) and [Lezer](https://lezer.codemirror.net/)
grammars, with no UI framework. A program can be shown and edited in three modes,
and the same text, undo history and selection carry over between them:

- **blocks**: each expression is a block that you navigate, select, drag and
  edit by structure;
- **structured**: plain-looking text in which the structure is still edited as a
  unit (move, select and delete whole expressions from the keyboard);
- **text**: ordinary CodeMirror text editing.

It is made to be usable with a keyboard and a screen reader as well as a mouse.
