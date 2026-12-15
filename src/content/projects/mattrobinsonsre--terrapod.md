---
repo: "mattrobinsonsre/terrapod"
name: "terrapod"
description: "Self-hosted, open-source platform for OpenTofu, Terraform, Pulumi and Ansible — a Terraform Enterprise and Ansible Tower replacement, with Terragrunt support, OPA policy-as-code and label-based RBAC."
readmeQualityOk: true
url: "https://github.com/mattrobinsonsre/terrapod"
language: "Python"
languages: ["Python"]
languagePcts: [70]
topics: ["infrastructure-as-code", "kubernetes", "oidc", "opentofu", "self-hosted", "terraform", "terraform-cloud", "opa", "policy-as-code", "gitops"]
stars: 295
forks: 28
openIssues: 4
closedIssues: 909
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2026-02-27T15:25:47Z"
lastCommitAt: "2026-12-15T15:05:01Z"
lastReleaseAt: "2026-03-10T09:21:33Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 33
maintainers: ["mattrobinsonsre", "the3venthoriz0n", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc9a280e0e794f9a5db3a508dd12599b1684e9777ecbad8d0a9feb1b3cf34fea/mattrobinsonsre/terrapod"
---

# Terrapod

> **Status.** The stable line is **1.11.x** — that is what `helm install` gives you
> and what the Quick Start below installs. **2.0 is in pre-release**; Pulumi and
> Ansible support land there and are **not** in 1.11.x. The release badge above
> includes pre-releases, so it may show a 2.0 pre-release rather than the stable
> line.

**A free, open-source, self-hosted alternative to Terraform Enterprise and Terraform Cloud (HCP Terraform)** — a **TACOS** (Terraform Automation and Collaboration Software) platform for teams standardizing on `terraform`, OpenTofu (`tofu`), or Terragrunt — which, **from 2.0**, also runs **Pulumi** programs and **Ansible** playbooks through that same workspace, RBAC and audit model (**policy and scanning are plan-shaped and do not gate a standalone configure** — see [Ansible: where it is not coerced](https://github.com/mattrobinsonsre/terrapod/blob/HEAD/docs/ansible.md#where-ansible-is-not-coerced-and-why)). Not a fork of any engine; it orchestrates them.
