---
repo: "mr-karan/writ"
name: "writ"
description: "Plan, approve, and apply OpenTofu on your own server. Open-source, self-hosted control plane: plans on request, approvals, a sealed apply with roles no CI job holds, drift, policy, and an audit log. One binary, Apache-2.0."
readmeQualityOk: true
url: "https://github.com/mr-karan/writ"
homepage: "https://writ.mrkaran.dev"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["approvals", "aws", "control-plane", "devops", "gitlab-ci", "gitops", "golang", "hcl", "iac", "infrastructure-as-code"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-12T04:51:47Z"
lastCommitAt: "2026-12-08T18:02:27Z"
lastReleaseAt: "2026-11-25T09:13:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 50
maintainers: ["mr-karan"]
openGraphImageUrl: "https://opengraph.githubassets.com/02a34ea8809f3e93aeae35bc606d0aa647e5edce99b432a8a44343ae13f3a042/mr-karan/writ"
---

# Writ

**Plan and apply OpenTofu on your own server.**

Writ is an open-source, self-hosted control plane for teams running [OpenTofu](https://opentofu.org) in production. It ships as one Go binary under Apache 2.0 with no limits on users, runs, or resources.

CI never applies infrastructure:

1. CI requests a plan for each pull request or merge request so your team reviews the changes on the Git host.
2. After merge, Writ plans each changed stack on the default branch.
3. A signed-in person with an `apply` grant applies that exact [sealed](https://github.com/mr-karan/writ/blob/HEAD/docs/concepts/glossary.md) (encrypted with the environment's key) saved plan in the control UI or with `writ apply --remote PLAN_ID`.

Review happens on the Git host (GitHub or GitLab). Writ checks that the saved plan still matches the live default branch and state before it runs.
