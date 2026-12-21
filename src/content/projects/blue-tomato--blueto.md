---
repo: "blue-tomato/blueto"
name: "blueto"
description: "🪐 BLUETO - the design system of Blue Tomato"
readmeQualityOk: true
url: "https://github.com/blue-tomato/blueto"
homepage: "https://blueto.blue-tomato.com/"
language: "TypeScript"
languages: ["TypeScript", "SCSS"]
languagePcts: [77, 23]
stars: 6
forks: 1
openIssues: 10
closedIssues: 21
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2024-06-28T09:17:25Z"
lastCommitAt: "2026-12-21T14:39:43Z"
lastReleaseAt: "2024-11-25T11:56:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 72
maintainers: ["roman-16"]
openGraphImageUrl: "https://opengraph.githubassets.com/c71e6fb7b04571552e0284ea2fc5a18550c6b3cba4522f88c94c5c691c571568/blue-tomato/blueto"
---

# [🪐 BLUETO](https://blueto.blue-tomato.com)

> the design system of Blue Tomato

## Usage

```sh
npm install @blue-tomato/blueto
```

It needs `react` and `react-dom` 19. The styles ship as one stylesheet next to the components:

```tsx
import "@blue-tomato/blueto/lib/blueto.css";
import { Button } from "@blue-tomato/blueto";

const AddToCart = () => <Button variant="secondary">In den Warenkorb</Button>;
```

Every text a component shows or announces is a prop with an English default, such as `moreText` on `ProductTile` or `nextButtonText` on `Pagination`. Prices come in already formatted (`price="€ 129,95"`).

The design tokens are available in SCSS:

```scss
@use "@blue-tomato/blueto/lib/index.module.scss" as *;

.teaser {
	padding: $space-16;
	color: $blue-1;

	@include font-14-b;

	@include mediaQuery(s) {
		padding: $space-24;
	}
}
```

and in TypeScript as `styles` (`styles.blue1`, `styles.space16`).

## Development

How to work on BLUETO and how it is released is in [CONTRIBUTING.md](https://github.com/blue-tomato/blueto/blob/HEAD/CONTRIBUTING.md).
