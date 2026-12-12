---
repo: "spapafot/playground"
name: "playground"
description: "A local web console for AWS Emulator"
readmeQualityOk: true
url: "https://github.com/spapafot/playground"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-05T16:08:24Z"
lastCommitAt: "2026-12-12T11:17:20Z"
lastReleaseAt: "2026-12-09T17:41:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 37
maintainers: ["spapafot"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1bc82550999c80947f79912fe0652717dcf82311bce840e999c9df5cfbd13b8/spapafot/playground"
---

# Playground

A local web console for [AWS Emulator](https://github.com/aws/aws-emulator).

Playground is an independent community project. It is not an AWS product and is not affiliated with or endorsed by AWS.

## Quick start

Start AWS Emulator as in AWS's own guides (the Linux package or [Getting started with Docker](https://docs.aws.amazon.com/emulator/latest/userguide/getting-started-docker.html)), then run the console with Node.js 24+:

```bash
npx --yes https://github.com/spapafot/playground/releases/download/v1.3.0/emulator-playground-1.3.0.tgz
```

Open `http://127.0.0.1:8787`. `--help` lists the options, such as `--port` and `--endpoint`.

Tested with AWS Emulator 1.0.1166. Playground follows the emulator's latest release; an older one can miss operations that pages rely on.

### Run the emulator and console in one container

From a checkout, with Docker running:

```bash
npm run docker:up
```

This builds the combined image locally. The console is at `http://127.0.0.1:8787`; AWS SDKs use
`http://127.0.0.1:4566` with the emulator's generated credentials. It also works from another
container on the same Compose network at `http://playground:4566`.
