---
repo: "edjonesdev/react-material-symbols"
name: "react-material-symbols"
description: "A minimalist package for adding Material Symbols to any React project."
readmeQualityOk: true
url: "https://github.com/edjonesdev/react-material-symbols"
homepage: "https://www.npmjs.com/package/react-material-symbols"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 34
forks: 12
openIssues: 4
closedIssues: 31
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-11-24T22:34:57Z"
lastCommitAt: "2026-12-17T11:30:14Z"
lastReleaseAt: "2023-03-10T07:33:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 49
maintainers: ["edjonesdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/e15aad935f204e12dc4b8cb145de1fb3aa72d7e0e201cf2a318813f2b7d05f1c/edjonesdev/react-material-symbols"
---

# React Material Symbols   

A simple package for adding [Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols) to any React project.

## Authors

- [@edjonesdev](https://www.github.com/edjonesdev)

## Installation

Install with npm

```bash
  npm i react-material-symbols
```

Requires React 18.2 or React 19 (`react` and `react-dom` are peer dependencies).

## SVG icons

Use per-icon SVG components when you only want the icons you import included in your application
bundle. No font download or CSS import is required.

```tsx
import { FolderIcon } from 'react-material-symbols/svg/folder';

export default function App() {
	return <FolderIcon variant='rounded' filled size={24} color='red' />;
}
```

The direct path above guarantees that only `FolderIcon` is loaded. You can also use named imports
from `react-material-symbols/svg`; bundlers with ES module tree-shaking will remove unused icons.
Every icon in `SymbolCodepoints` is available in all three design families and both fill states.
