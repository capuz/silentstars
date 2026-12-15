---
repo: "vaadin/docs"
name: "docs"
description: "Official documentation for Vaadin"
readmeQualityOk: true
url: "https://github.com/vaadin/docs"
homepage: "https://vaadin.com/docs"
language: "AsciiDoc"
languages: ["AsciiDoc"]
languagePcts: [69]
topics: ["vaadin", "documentation"]
stars: 38
forks: 224
openIssues: 270
closedIssues: 692
watchers: 18
contributors: 133
recentReleases: 0
createdAt: "2020-01-20T12:45:56Z"
lastCommitAt: "2026-12-15T10:02:34Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 63
maintainers: ["totally-not-ai[bot]", "vaadin-bot", "tomivirkki"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1a8b8e95caae5cc815c5d76a2ae0be5ecc0c1c3500b301e89085eda63ab55b4/vaadin/docs"
---

# Vaadin documentation

Official documentation and code examples for Vaadin.

This repository does not generate the [vaadin.com/docs](https://vaadin.com/docs) website. It only contains the content for them. The builds are done using [Vaadin Design System Publisher](https://vaadin.com/design-system-publisher).

You can run the local development build with the following command:

```sh
npm run dspublisher:start
```

## Contents

Files not explicitly listed below are from the standard Vaadin project setup.

### `articles`

A hierarchy of AsciiDoc files (`.adoc`), documenting the use of all Vaadin features. The file path defines the resulting URL on the documentation site.

For example:

- `articles/flow/index.adoc` → `/flow/`
- `articles/flow/forms/data-binding.adoc` → `/flow/forms/data-binding/`

See the [contribution guides](https://vaadin.com/docs/contributing/docs) to learn more.

### `frontend`

TypeScript examples, which are included as rendered examples in the documentation. Follow Vaadin best practices when creating code examples.
