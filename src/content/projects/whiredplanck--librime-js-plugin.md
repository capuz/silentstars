---
repo: "WhiredPlanck/librime-js-plugin"
name: "librime-js-plugin"
description: "Extending RIME with JavaScript"
readmeQualityOk: true
url: "https://github.com/WhiredPlanck/librime-js-plugin"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-10-05T09:24:54Z"
lastCommitAt: "2026-12-07T12:33:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 58
maintainers: ["WhiredPlanck"]
openGraphImageUrl: "https://opengraph.githubassets.com/1060148124259a216b6aadd3da40b2e284d137aaa078bd9dfcd58466dec4ec70/WhiredPlanck/librime-js-plugin"
---

# librime-js: extending [RIME](https://rime.im) with JavaScript

A librime plugin that lets a schema extend the engine with JavaScript. It
supplies the same four component types as librime-lua, but the script contract
is ES modules and plain data rather than a mirrored C++ API:

```js
// js/date_translator.js
import { isoDate } from "./utils/date.js";

export function create() {
    return {
        *translate(input, segment) {
            if (input !== "date") return;
            yield { text: isoDate() };
        },
    };
}
```

```yaml
# *.custom.yaml
patch:
  engine/translators:
    - js_translator@date_translator
```

## Component types

| Type | Handler | Purpose |
| --- | --- | --- |
| `js_translator` | `translate(input, segment)` | produces candidates |
| `js_filter` | `filter(translation, candidates)` | rewrites candidates lazily |
| `js_processor` | `process(key)` | handles raw key events |
| `js_segmentor` | `segment(segmentation)` | recognises segments |

The name after `@` is the module name, resolved under `<user data>/js/` and
then `<shared data>/js/`. `rime.js` can still hold several components as named
exports.
