---
repo: "soywiz/jspspemu"
name: "jspspemu"
description: "typescript psp emulator https://jspspemu.soywiz.com/"
readmeQualityOk: true
url: "https://github.com/soywiz/jspspemu"
homepage: "https://soywiz.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 103
forks: 51
openIssues: 12
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2014-03-24T01:40:37Z"
lastCommitAt: "2026-12-28T14:32:56Z"
lastReleaseAt: "2015-05-05T06:58:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 84
undervaluedScore: 46
maintainers: ["soywiz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb8385a993ffa3ceb1871a9595296f3f99ea0247e0e4195f4d7c5225bc06063f/soywiz/jspspemu"
---

jspspemu
========


A PSP emulator made using javascript (actually typescript). It works with modern browsers.



The web player defaults to [Internet ad hoc multiplayer](https://github.com/soywiz/jspspemu/blob/HEAD/docs/internet-adhoc.md). Use `?adhoc=ws` for the local WebSocket relay. Public relays can see group announcements and peers may see your IP address.

### Editing:

You can use WebStorm or Visual Studio Code, that is available for Windows, Linux and Mac.
<https://code.visualstudio.com/> or <https://www.jetbrains.com/webstorm/> 
Then you have to open the root folder, it will detect `tsconfig.json` and you will be able to edit.
In order to compile as you edit, please read next section `Building from source`.

### Building from source:

Install Node.js 22 and the locked dependencies. Build and serve the player with

```bash
npm ci
npm run build
npm run serve
```

Open the local URL printed by the server. Use `PORT=8001 pnpm serve` to keep port 8001. The development server sends the cross-origin isolation headers needed for separate CPU and GE workers.
