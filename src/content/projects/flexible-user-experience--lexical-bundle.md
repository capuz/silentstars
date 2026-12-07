---
repo: "Flexible-User-Experience/lexical-bundle"
name: "lexical-bundle"
description: "An opinionated custom Symfony WYSWYG form type based on Stimulus and Lexical"
readmeQualityOk: true
url: "https://github.com/Flexible-User-Experience/lexical-bundle"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [55, 33]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-19T08:19:48Z"
lastCommitAt: "2026-12-07T12:28:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 34
maintainers: ["davidromani"]
openGraphImageUrl: "https://opengraph.githubassets.com/04564b7a06e7d9ae5fcde35649bfcd8b1026c1ddeb63c3c6042b3df811230b4e/Flexible-User-Experience/lexical-bundle"
---

# FlexibleUxLexicalBundle

A reusable Symfony bundle providing **`LexicalFormType`** — a lightweight rich-text editor
form field built on Meta's [Lexical](https://lexical.dev), wired for
[AssetMapper](https://symfony.com/doc/current/frontend/asset_mapper.html),
[Stimulus](https://symfony.com/bundles/StimulusBundle) and
[UX Icons](https://symfony.com/bundles/ux-icons).

The field renders a toolbar (undo / redo, cut / copy / paste — including paste from Word —,
bold, italic, underline, strikethrough, subscript / superscript, remove format, text alignment,
bulleted / numbered lists, indentation, link, unlink, iframe embeds, HTML source editing) and a
contenteditable surface around a hidden `<textarea>`. The editor reads the
textarea's HTML on load and writes plain, semantic HTML back on every change, so it is a drop-in
replacement for a plain textarea and **degrades to that textarea when JavaScript is disabled**. No
build step is required — everything runs through AssetMapper's importmap.

## Requirements

- PHP 8.2+
- Symfony 7.4 or 8.x with AssetMapper, StimulusBundle and UX Icons
