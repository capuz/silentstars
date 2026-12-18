---
repo: "acrool/acrool-react-picker"
name: "acrool-react-picker"
description: "This is a react method to quickly combine buttons/input with Picker"
readmeQualityOk: true
url: "https://github.com/acrool/acrool-react-picker"
homepage: "https://acrool-react-picker.pages.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["react-picker", "reactjs"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-08-05T06:06:13Z"
lastCommitAt: "2026-12-18T05:41:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 51
maintainers: ["imagine10255"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/838187335/fb27d4bb-b394-47c2-adc5-0a493505dafe"
---

# Acrool React Picker

    This is a react method to quickly combine buttons with Picker

`^2.0.0 support react >=18.0.0 <20.0.0, animation by motion (Web Animations API), no framer-motion`

`^1.1.0 support react >=18.0.0 <20.0.0, framer-motion`

## Features

- Quickly create various Pickers such as Datepicker, timepicker, Select dropdown, etc.
- Plug and unplug using `motion` (`AnimatePresence` + the mini `animate`, Web Animations API)
- Simulate the browser's native drop-down menu behavior (click outside to close, lose focus to close, open the menu when the keyboard is pressed or blank)
- The agent menu OnChange and value changes can be controlled freely and will be saved when the menu is closed.

## Install

```bash
yarn add @acrool/react-picker
```

## Usage

add in your index.tsx
```tst
import "@acrool/react-picker/dist/index.css";
```

add in your App.tsx
