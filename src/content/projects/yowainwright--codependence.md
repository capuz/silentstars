---
repo: "yowainwright/codependence"
name: "codependence"
description: "Stop wrestling with code dependencies. Use Codependence! 🤼‍♀️"
readmeQualityOk: true
url: "https://github.com/yowainwright/codependence"
homepage: "https://jeffry.in/codependence/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["dependencies", "dependency-manager", "monorepo", "release-management", "security-tools", "publishing", "releases", "nodejs", "npm"]
stars: 142
forks: 0
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2022-06-08T06:58:30Z"
lastCommitAt: "2026-12-29T11:27:16Z"
lastReleaseAt: "2026-08-26T01:13:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 42
maintainers: ["yowainwright", "dependabot[bot]", "myadegar-highnote"]
openGraphImageUrl: "https://opengraph.githubassets.com/c44c5b8146cf86b3937be0cd6025c02967d4a3b45d9afd1a65a4b61ac214202d/yowainwright/codependence"
discussionCount: 0
---

# [Codependence](https://jeffry.in/codependence/)

**One configuration for every package manager.**

**Codependence** checks and updates dependencies across package managers for Node, Python, Go, and Rust. It also supports Docker, GitHub Actions, and Helm.

This means you control how you update and why you update dependenceis. Versus other tools, Codependence caters to a project's context vs a dependency's context. 

Install the CLI with [npm or Homebrew](#install).

---

## Main use case

**Keep selected packages unchanged and update the rest**

Suppose a project must stay on React `^19.0.0`, but its other dependencies should keep moving. Configure its package manager in `.codependencerc`:

```diff
{
  "config": {
    "app": {
      "path": "package.json",
      "manager": "pnpm",
+      "mode": "precise",
+      "codependencies": ["react"]
    }
  }
}
```

Here, `mode: "precise"` checks the other packages and leaves React's declaration unchanged. React stays written as `^19.0.0` in `package.json`; that is still a version range, not an exact installed version.

After adding `"update": "codependence --update"` to `package.json` as shown in
[Configuration](#configuration), run:
