---
repo: "soywiz/jspspemu"
name: "jspspemu"
description: "typescript psp emulator https://jspspemu.soywiz.com/"
readmeQualityOk: true
url: "https://github.com/soywiz/jspspemu"
homepage: "https://soywiz.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 102
forks: 51
openIssues: 12
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2014-03-24T01:40:37Z"
lastCommitAt: "2026-12-12T21:30:17Z"
lastReleaseAt: "2015-05-05T06:58:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 74
undervaluedScore: 27
maintainers: ["soywiz"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ec185c15d9952c76b9d28e29db09e102f67f0ae63e4dbd617d05545bd57b3c5/soywiz/jspspemu"
---

jspspemu
========


A PSP emulator made using javascript (actually typescript). It works with modern browsers.



### Editing:

You can use WebStorm or Visual Studio Code, that is available for Windows, Linux and Mac.
<https://code.visualstudio.com/> or <https://www.jetbrains.com/webstorm/> 
Then you have to open the root folder, it will detect `tsconfig.json` and you will be able to edit.
In order to compile as you edit, please read next section `Building from source`.

### Building from source:

First install node.js >= 14: <https://nodejs.org/>

You can use yarn to execute tasks.

#### To build a bundle js:

```bash
yarn build
```

#### To watch and serve:

```bash
yarn serve
```

Open <http://127.0.0.1:9000/> in a browser to start using it

#### To launch tests:

```bash
yarn test
```

### Compatibility:

Lastest version have been tested on:
* Google Chrome 36 (fastest)
* Opera 23
* Firefox 31
* Internet Explorer 11 (no sound)
* Safari 8 (it won't work with prior versions because of the lack of webgl support)

Opera and Chrome performs the best because they use V8 that is lightning fast.
