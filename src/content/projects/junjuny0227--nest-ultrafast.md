---
repo: "junjuny0227/nest-ultrafast"
name: "nest-ultrafast"
description: "Build an unchanged NestJS app into a single native binary by swapping one build command. Powered by Rust, no Rust toolchain needed."
readmeQualityOk: true
url: "https://github.com/junjuny0227/nest-ultrafast"
homepage: "https://junjuny0227.github.io/nest-ultrafast/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [64, 26]
topics: ["compiler", "nestjs", "rust", "single-binary", "typescript"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-11T16:51:16Z"
lastCommitAt: "2026-12-18T05:43:02Z"
lastReleaseAt: "2026-12-16T13:05:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 58
maintainers: ["junjuny0227"]
openGraphImageUrl: "https://opengraph.githubassets.com/eca393102daf674f063e4c3016ff63886f81cc13fe639e0d4bc1c6989b8d8590/junjuny0227/nest-ultrafast"
---

## The one-command swap

```diff
# npm i -D nest-ultrafast, then in the app directory, where tsconfig.json is:
- nest build
+ npx nest-ultrafast build

# run
- node dist/main
+ ./dist/app
```

`nest-ultrafast build` reads the app's TypeScript sources unchanged and writes a native
executable to `dist/app`. It is a devDependency of the app: npm installs a prebuilt engine for
the machine, the build attaches the app's program to it, and no Rust toolchain is involved;
`--native` compiles the app with cargo instead, from a checkout. Version **0.11.0** is on npm
(0.1.0, the first, was published 2026-12-14), with prebuilt packages for macOS and Linux. In
0.11.0, M16b ports file-type 22.3.0 so that `FileTypeValidator` detects an
upload's type from its bytes as Nest does ([roadmap](https://junjuny0227.github.io/nest-ultrafast/roadmap.html)).
