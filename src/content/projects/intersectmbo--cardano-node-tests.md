---
repo: "IntersectMBO/cardano-node-tests"
name: "cardano-node-tests"
description: "System and end-to-end (E2E) tests for cardano-node."
readmeQualityOk: true
url: "https://github.com/IntersectMBO/cardano-node-tests"
homepage: "https://tests.cardano.intersectmbo.org/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 59
forks: 28
openIssues: 41
closedIssues: 309
watchers: 20
contributors: 30
recentReleases: 0
createdAt: "2020-08-12T08:06:11Z"
lastCommitAt: "2026-11-30T15:15:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 55
maintainers: ["mkoura", "dependabot[bot]", "Unisay"]
openGraphImageUrl: "https://opengraph.githubassets.com/80860c4f13e4ef4f23a0d7896ccb184e8da02436b6c0de9d89152652e76ecab5/IntersectMBO/cardano-node-tests"
discussionCount: 0
---

# cardano-node-tests

> **System and end-to-end (E2E) tests for cardano-node.**

📘 Check the [documentation site](https://tests.cardano.intersectmbo.org) for full usage guides, setup instructions, and details.

---

## 🚀 Running Tests with GitHub Actions

Run tests easily using GitHub Actions:

1. **Fork** this repository.

2. Enable GitHub Actions in your fork:

   * Go to `Settings` ➝ `Actions` ➝ `General` ➝ `Actions permissions`
   * Check ✅ `Allow all actions and reusable workflows`

3. Navigate to the `Actions` tab, then choose:

   * `01 Regression tests`, or
   * `02 Regression tests with db-sync`, or
   * `03 Upgrade tests`

4. Click `Run workflow` to start testing.

---

## 🖥️ Running Tests Locally

The preferred way is via `runner/runc.sh`, which builds a container image and runs tests inside it using **podman** or **docker**. If the host has `/nix`, it is bind-mounted into an Alpine container; otherwise a self-contained NixOS container is used — **no local Nix installation required**.

```sh
./runner/runc.sh ./runner/regression.sh
```

Run with clock skew on one pool node:
