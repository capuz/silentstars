---
repo: "limrun-inc/typescript-sdk"
name: "typescript-sdk"
description: "TypeScript SDK and lim CLI for Limrun: cloud iOS simulators, Android emulators, macOS VMs, and remote Xcode and Gradle builds."
readmeQualityOk: true
url: "https://github.com/limrun-inc/typescript-sdk"
homepage: "https://limrun.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai-agents", "android-emulator", "cli", "coding-agents", "gradle", "ios-simulator", "limrun", "mobile-development", "sdk", "typescript"]
stars: 12
forks: 12
openIssues: 9
closedIssues: 1
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2025-09-08T14:42:42Z"
lastCommitAt: "2026-12-29T13:40:01Z"
lastReleaseAt: "2025-10-07T09:18:55Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 81
undervaluedScore: 76
maintainers: ["turkenh", "enesonus", "enesgules"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1052784710/6efe92d3-79b7-4fc3-aa48-c39d1a328671"
---

# Limrun TypeScript API Library

This library provides convenient access to the Limrun REST API from server-side TypeScript or JavaScript.

The documentation can be found on [docs.limrun.com](https://docs.limrun.com). The full API of this library can be found in [api.md](https://github.com/limrun-inc/typescript-sdk/blob/HEAD/api.md).

## Installation

```sh
npm install @limrun/api
```

## Workload identity federation

Authenticate with a JWT from your identity provider after an organization admin
creates a [federation binding](https://docs.limrun.com/docs/platform/workload-identity-federation).
Point the client at a file your runtime keeps current, such as a Kubernetes projected token:

```ts
const client = new Limrun({
  workloadTokenFile: '/var/run/identity/token',
  bindingId: 'binding_REPLACE_WITH_BINDING_ID',
});
```

Or pass the JWT itself. A string is exchanged as is on every renewal, so it stops working once
that JWT expires. Pass a function instead when the client outlives the JWT; the SDK calls it
for every exchange:

```ts
const client = new Limrun({
  workloadToken: async () => getIdTokenFromYourProvider(),
  bindingId: 'binding_REPLACE_WITH_BINDING_ID',
});
```
