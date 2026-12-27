---
repo: "peaceroad/p7d-markdown-it-hr-sandwiched-semantic-container"
name: "p7d-markdown-it-hr-sandwiched-semantic-container"
description: "A markdown-it plugin. If a paragraph group is sandwiched between two hr elements of the same symbol type, and the first word of the paragraph group has a semantic meaning, then the paragraph group change to a semantic container."
readmeQualityOk: true
url: "https://github.com/peaceroad/p7d-markdown-it-hr-sandwiched-semantic-container"
homepage: "https://www.npmjs.com/package/@peaceroad/markdown-it-hr-sandwiched-semantic-container"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-07-05T13:14:35Z"
lastCommitAt: "2026-12-27T18:25:35Z"
lastReleaseAt: "2022-05-23T14:59:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 39
maintainers: ["peaceroad"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef458bd6902ffafae298ce9f6e4cb11570be30c052f8f3d2a72702e712e15eb7/peaceroad/p7d-markdown-it-hr-sandwiched-semantic-container"
---

# p7d-markdown-it-hr-sandwiched-semantic-container

This is a markdown-it plugin that turns selected paragraph groups into semantic HTML containers.
When a group is sandwiched between two horizontal rules made from the same marker type (`-`, `*`, or `_`), and the first block starts with a registered semantic label, the plugin replaces the surrounding `hr` tokens with a semantic container such as `<section>` or `<aside>`.

For example, this Markdown:

```md
A paragraph 1.

---

Notice. A paragraph 2.

---

A paragraph 3.
```

is rendered as:

```html
<p>A paragraph 1.</p>
<section class="sc-notice" role="doc-notice">
<p><span class="sc-notice-label">Notice<span class="sc-notice-label-joint">.</span></span> A paragraph 2.</p>
</section>
<p>A paragraph 3.</p>
```

Representative built-in labels include `Notice`, `Information`, and `Column`;
familiar callouts such as `Note`, `Tip`, `Important`, `Warning`, and `Caution`;
and document-oriented labels such as `Summary`, `Requirements`, and
`Procedure`. The complete catalog is linked below.

## Install

```bash
npm install @peaceroad/markdown-it-hr-sandwiched-semantic-container
```
