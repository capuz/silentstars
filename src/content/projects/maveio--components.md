---
repo: "maveio/components"
name: "components"
description: "privacy friendly (🇪🇺) iframe-less, video UI elements for videos hosted on mave.io"
readmeQualityOk: true
url: "https://github.com/maveio/components"
homepage: "https://mave.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 10
forks: 5
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-03-06T12:03:22Z"
lastCommitAt: "2026-12-14T09:40:03Z"
lastReleaseAt: "2023-06-14T12:26:12Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 83
maintainers: ["davidvanleeuwen", "mave-bot", "bluebird42"]
openGraphImageUrl: "https://opengraph.githubassets.com/536feb8425fa6b480cc7bcaf6f5a407cf6f73cf6af624ace74bc6d77e68cd45c/maveio/components"
---

# components

Components are pre-built rich UI components that help you build your own video experiences across desktop and mobile (web). There is no need to run external iframes these days. This library leverages the power of [webcomponents](https://developer.mozilla.org/en-US/docs/Web/API/Web_components), which makes it fast and has a small footprint. You can create a (free) account on [mave.io](https://mave.io).

[Install](#install) •
[Usage](#usage) •
[Contributing](#contributing) •
[Docs](https://mave.io/docs/)

## Get started

Include the following in your site (and [create an account](https://app.mave.io/signup)):

```html
<script
  type="module"
  src="https://cdn.video-dns.com/npm/@maveio/components/+esm"
></script>
```

and start using our [components](#usage)!

## Individual components

Load a single component and its dependencies instead of the full library:

```html
<script
  type="module"
  src="https://cdn.video-dns.com/npm/@maveio/components/clip/+esm"
></script>

<mave-clip embed="{embed id}"></mave-clip>
```
