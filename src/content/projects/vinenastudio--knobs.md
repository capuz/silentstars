---
repo: "vinenastudio/knobs"
name: "knobs"
description: "devtools for design engineers"
readmeQualityOk: true
url: "https://github.com/vinenastudio/knobs"
homepage: "https://knobs.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["a11y", "accessibility", "ai-agents", "chrome-extension", "color-blindness", "dark-mode", "design-engineering", "developer-tools", "devtools", "frontend"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-15T12:50:47Z"
lastCommitAt: "2026-12-08T12:46:51Z"
lastReleaseAt: "2026-11-12T10:30:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 56
maintainers: ["mertbuilds"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a238f3a9c9053c701a307dddce1ca4e865e30844bd060d303d7b89fe3835c29/vinenastudio/knobs"
---

knobs is a free, open source panel for web developers and designers. Open any page and test how it looks in dark mode, on a phone, with reduced motion, with larger text, in another language or in another time zone. You do not change your system settings or your code.

## Install

### Chrome extension

1. [Add knobs to Chrome](https://chromewebstore.google.com/detail/knobs/cpdmafeojnbdnnhldafobkaajiemcidj).
2. Open the page you are building, also on localhost.
3. Click the knobs icon and set a knob. The page changes at once.

### npm package

The same panel ships as the npm package @vinena/knobs. Add it to your own app in development, and the panel opens there for your whole team, with no extension.

```sh
npm i -D @vinena/knobs
```

```js
import { mount } from '@vinena/knobs';

if (import.meta.env.DEV) mount();
```

Press `⇧K`, or click the handle on the right edge of the window, to open the panel. React, Next.js and the early script are in the [docs](https://knobs.dev/docs/start).
