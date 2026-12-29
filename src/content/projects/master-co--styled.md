---
repo: "master-co/styled"
name: "styled"
description: "Create reusable and extensible styled elements in one line"
readmeQualityOk: true
url: "https://github.com/master-co/styled"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["component", "element", "react", "css", "styled"]
stars: 36
forks: 1
openIssues: 1
closedIssues: 4
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2022-07-12T14:58:14Z"
lastCommitAt: "2026-12-29T15:46:32Z"
lastReleaseAt: "2022-08-24T06:36:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 28
maintainers: ["1aron"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/513185621/1fa3fab2-d7bd-4490-977b-412aef000c8d"
discussionCount: 0
---

## Features
Vanilla, Next, React, Vue, Tailwind CSS, and [Master CSS](https://rc.css.master.co/docs/installation) are available:

* ⚡️ Ultra-lightweight **~1.5KB**, powered by [`Proxy`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
* 🛡️ Type safety
* 🌈 Dynamically change styles based on properties
* 💫 Re-expand existing elements, like `NextLink`
* 🧩 Compatible with server and client components
* 🪄 Built-in first-class [`clsx`](https://github.com/lukeed/clsx) handling

## Why?
😰 **Before**: Creating a simple styled element using a FunctionalComponent is unpleasant.
```tsx
function Button(props) {
    return (
        <button {...props} className={"inline-flex font:14" + (props.className ? ' ' + props.className : '')}>
            {props.children}
        </button>
    )
}
```
🥳 **After**: It's in one line and ~80% code less.
