---
repo: "chef/chef-load"
name: "chef-load"
description: "chef-load - a tool for simulating load on a Chef Infra Server and/or a Chef Automate server"
readmeQualityOk: true
url: "https://github.com/chef/chef-load"
homepage: "https://www.chef.io"
language: "Roff"
languages: ["Roff"]
languagePcts: [94]
topics: ["chef", "load-testing", "performance-testing", "chef-infra", "chef-infra-server"]
stars: 33
forks: 15
openIssues: 3
closedIssues: 6
watchers: 56
contributors: 22
recentReleases: 1
createdAt: "2015-12-09T16:20:37Z"
lastCommitAt: "2026-12-21T19:45:58Z"
lastReleaseAt: "2026-12-21T19:46:12Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 90
undervaluedScore: 41
maintainers: ["Stromweld", "brianLoomis", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/36cf7675dbe1f018963a0d338d838a47a860fcf02d908ee3524a8ed07fe019b0/chef/chef-load"
---

# chef-load

## Description

chef-load is a tool that simulates Chef Client API load on a [Chef Server](https://www.chef.io/chef/) and/or a [Chef Automate server](https://www.chef.io/automate/).

It is designed to be easy to use yet powerfully flexible and accurate in its simulation of the chef-client run.

It supports three load modes:

* **`policyfile`** (default) — all nodes follow the policyfile API flow (`GET policy_groups/<group>/policies/<name>` / `GET cookbook_artifacts/<name>/<identifier>`), matching Chef Infra Client runs with `PolicyName`/`PolicyGroup` set.
* **`legacy`** — all nodes follow the traditional run-list/roles/environments flow (original behaviour).
* **`mixed`** — a configurable fraction of nodes use the policyfile flow; the remainder use the legacy flow.

It works well at this point but there is always room for improvement so please provide feedback.

## Considerations when applying high load

chef-load will periodically resolve hostnames for the API requests. It is recommended that the
hostnames and their IP addresses are put in the system's `/etc/hosts` file so chef-load does not
need to make DNS requests.
