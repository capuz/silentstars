---
repo: "saadel/blood-react-compiler"
name: "blood-react-compiler"
description: "A TSX/JSX React Compiler written in Blood"
readmeQualityOk: true
url: "https://github.com/saadel/blood-react-compiler"
language: "Python"
languages: ["Python", "JavaScript", "HTML"]
languagePcts: [37, 37, 23]
topics: ["blood-lang", "jsx", "react-compiler", "tsx", "webassembly"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-23T20:54:09Z"
lastCommitAt: "2026-12-28T16:14:13Z"
lastReleaseAt: "2026-12-28T15:46:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 44
maintainers: ["saadel"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4e7b763e0ea5f197cab2fd008d18faa983889f5b78d94c0b594adf1b2285835/saadel/blood-react-compiler"
---

---

## Before / After

```tsx
// Input (TSX)
interface BadgeProps {
  label: string;
  count?: number;
}

export function Badge({ label, count = 0 }: BadgeProps) {
  return <span className="badge">{label}: {count}</span>;
}
```

```jsx
// Output (brc compile)
import { c as _c } from "react/compiler-runtime";

export function Badge({ label, count = 0 }) {
  const $ = _c(3);
  let t0;
  if ($[0] !== label || $[1] !== count) {
    t0 = <span className="badge">{label}: {count}</span>;
    $[0] = label;
    $[1] = count;
    $[2] = t0;
  } else {
    t0 = $[2];
  }
  return t0;
}
```

Static allocations emit React's sentinel guard (`Symbol.for("react.memo_cache_sentinel")`). `useMemo` and `useCallback` are unwrapped directly into `$[i]` cache slots; `"use no memo"` opts out at file or function level.

## Vite Plugin

`vite-plugin-brc` wraps the freestanding 79.1 KB WASM module with zero dependencies and VLQ Source Map v3 support:

```js
// vite.config.js
import brc from "./vite-plugin-brc/index.js";

export default {
  plugins: [brc()],
};
```
