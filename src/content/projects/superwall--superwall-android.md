---
repo: "superwall/Superwall-Android"
name: "Superwall-Android"
description: "Remotely configure every aspect of your paywall and double your revenue."
readmeQualityOk: true
url: "https://github.com/superwall/Superwall-Android"
homepage: "https://superwall.com"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["android", "iap", "java", "jetpack-compose", "kotlin", "kotlin-coroutines", "ota", "receipt-validation", "revenue-cat"]
stars: 33
forks: 19
openIssues: 15
closedIssues: 22
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2023-05-18T22:57:23Z"
lastCommitAt: "2026-12-07T12:06:13Z"
lastReleaseAt: "2023-11-01T10:10:17Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 90
undervaluedScore: 63
maintainers: ["ianrumac", "Makisuo", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/670a885e18e931c4043db11854af48851ca3444e42584ba9aa72461c621ff55e/superwall/Superwall-Android"
---

AI-powered paywalls, subscriptions and experiments for Android apps.

## Add Superwall with a single prompt

Paste this into your coding agent. It installs the SDK, sets up entitlements and adds your first paywall.

```text
Install Superwall into my app using the skill at github.com/superwall/skills
```

Prefer a guided setup? Run this from your app’s folder. It signs you up or in, then runs Claude Code or Codex for you:

```bash
npx superwall integrate
```

Read the [agent integration guide](https://superwall.com/docs/agents/integrate-the-sdk) for details.

Run this from your app’s folder. It follows the same steps, starting from your existing setup:

```bash
npx superwall migrate
```

## Manual quick start

Install and configure the SDK yourself. Requires `minSdk` 23 or later.

### 1. Install the SDK

Add the dependency to your app’s `build.gradle.kts`, using the [latest version](https://github.com/superwall/Superwall-Android/releases):

```kotlin
implementation("com.superwall.sdk:superwall-android:<latest-version>")
```

Then add the permissions and the paywall activity to your `AndroidManifest.xml`:
