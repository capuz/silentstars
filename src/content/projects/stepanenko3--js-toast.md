---
repo: "stepanenko3/js-toast"
name: "js-toast"
description: "Toasts for Javascript and Typescript"
readmeQualityOk: true
url: "https://github.com/stepanenko3/js-toast"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-10-03T11:31:46Z"
lastCommitAt: "2026-12-22T10:36:51Z"
lastReleaseAt: "2022-10-03T11:33:11Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 36
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c35acc51fe5e98ee5c22c4082638a101957ddd1fa1751b2c0f3919df32d3d6b/stepanenko3/js-toast"
---

# Toasts for Javascript and Typescript

## Installation

```bash
npm i @stepanenko3/js-toast
```

## Usage

```js
import Toast from '@stepanenko3/js-toast';
// Optional default styles (or style the classes below yourself):
import '@stepanenko3/js-toast/style.css';

Toast.show({
    title: 'Saved',
    content: 'Your changes were saved.',
    position: 'bottom-right',
    duration: 5000,
    showclose: true,
    progressbar: 'bottom',
    onclose: () => console.log('closed'),
});
```

`Toast.show()` returns the toast element, or `null` when the same title and content are already shown in that
position (`preventDuplicate`, on by default; the shown one restarts its timer).

Without a bundler: `<script src="https://unpkg.com/@stepanenko3/js-toast/dist/js-toast.umd.cjs"></script>`
gives a global `Toast`.
