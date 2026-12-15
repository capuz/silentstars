---
repo: "arthurbernierjr/kofujs"
name: "kofujs"
description: "KofuJS a slightly opinionated and elegant JS framework"
readmeQualityOk: true
url: "https://github.com/arthurbernierjr/kofujs"
homepage: "https://kofujs-demo.herokuapp.com/"
language: "CSS"
languages: ["CSS", "JavaScript"]
languagePcts: [49, 47]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2019-12-26T05:48:42Z"
lastCommitAt: "2026-12-15T17:03:14Z"
lastReleaseAt: "2020-02-10T03:16:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 73
undervaluedScore: 52
maintainers: ["arthurbernierjr"]
openGraphImageUrl: "https://opengraph.githubassets.com/407ef31f9fb75eaa0d4a44caa967bdf42c35305ec85ae787c403d7ae3be4a734/arthurbernierjr/kofujs"
---

# Kofu 2.0.3

Build web apps in [MambaScript](https://mambascript.org/). Kofu connects the first HTML your server sends to the buttons, forms and navigation people use in the browser. Write a page once, load its data on the server and keep it interactive after it arrives.

[Start with a greeting](https://kofu.codecomeup.com/docs/) · [Explore examples](https://kofu.codecomeup.com/examples/) · [Read the API guide](https://github.com/arthurbernierjr/kofujs/blob/HEAD/packages/API.md)

## Build your first page

Install Node.js 22.15 or newer. Open a terminal in a folder where you can create a new project. Run the commands in order. The fourth creates a local `.env` file with an example development port.

```sh
npx @codecomeup/create-kofu-app@2.0.3 hello --template fullstack
cd hello
npm install
node -e "require('node:fs').writeFileSync('.env', 'PORT=3000\\n', {flag:'wx'})"
npm run dev
```

Open the address printed by Kofu. You should see **Hello from Kofu.** Click **Say hello** and the heading becomes **Hello again.**

In `api/greeting.server.mamba`, change the reply for `'again'` to `'Good to see you.'`
