---
repo: "master-co/theme-mode"
name: "theme-mode"
description: "A lightweight utility for switching CSS theme modes"
readmeQualityOk: true
url: "https://github.com/master-co/theme-mode"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-03-01T07:04:16Z"
lastCommitAt: "2026-12-29T15:46:33Z"
lastReleaseAt: "2024-06-09T00:49:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 31
maintainers: ["1aron"]
openGraphImageUrl: "https://opengraph.githubassets.com/de278cfa172a230c65ca16ee60a26b44543e661790349aa71d6b17247956afed/master-co/theme-mode"
discussionCount: 0
---

[Try it out on the Master CSS documentation site.](https://rc.css.master.co/docs)

## Features
Vanilla, Next, React, Vue, Svelte, and Master CSS are available:

* ⚡️ Ultra-lightweight **~1.2KB**
* 🌈 Switch between `light`, `dark`, and `system`
* 💖 Sync with system theme preferences
* 💾 Store the user's preference in `localStorage`
* 💫 Access theme preferences and modes through context
* 🧩 Built-in `"use client"` directive

## Why should I use this?
The `prefers-color-scheme` cannot force override to the specified color mode. Once you want to switch themes, you cannot use `@media (prefers-color-scheme: dark)`.

https://stackoverflow.com/questions/56300132/how-to-override-css-prefers-color-scheme-setting

## How does this work?
This package automatically switches themes using `class=""` and `color-scheme:`; that's it.
```html
<html class="dark" style="color-scheme: dark">
    <body>
        <h1 class="bg:black@dark bg:white@light">Hello World</h1>
    </body>
</html>
```
To view the source code examples:
