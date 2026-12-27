---
repo: "compiled-run/markless"
name: "markless"
description: "Build for any device, the web way"
readmeQualityOk: true
url: "https://github.com/compiled-run/markless"
homepage: "https://markless.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 8
forks: 1
openIssues: 82
closedIssues: 78
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-07-01T05:09:59Z"
lastCommitAt: "2026-12-27T17:59:33Z"
lastReleaseAt: "2026-08-30T17:57:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 49
maintainers: ["thejackshelton", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9eaf08f02d010c4cc0e87e7916ac94aeebf556bb09d86a54b03bf06fe84b944/compiled-run/markless"
---

Write elements, events and CSS in JavaScript. Markless compiles them for the web, and for iOS and Android as native views.

## What it looks like

```tsx
import { computed, state } from '@markless/core';

export default function Order() @{
	let mugs = state(1);
	const total = computed(() => mugs * 4);

	<section>
		<p>Mugs: {mugs}</p>
		<p>Total: {total} dollars</p>
		<button onClick={() => mugs++}>Add a mug</button>
		@if (mugs > 3) {
			<p>That is a lot of coffee.</p>
		}
	</section>
}
```

- `@{ }` holds JavaScript statements, like `let mugs = state(1);`, followed by the elements to show.
- `{ }` inside the elements holds a JavaScript expression, like `{mugs}` or `{mugs * 4}`. When `mugs` changes, every spot that shows it, or `total`, changes too.
- Lines that start with `@` (`@if`, `@for`, `@switch`, `@try`) control which elements show.
- `mugs` is a plain `let`. You read it and assign to it like any variable.

[Reading a .tsui file](https://markless.dev/start/reading-tsui) walks through it line by line.
