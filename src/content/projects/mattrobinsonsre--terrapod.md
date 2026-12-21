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
stars: 300
forks: 31
openIssues: 18
closedIssues: 926
watchers: 3
contributors: 15
recentReleases: 0
createdAt: "2026-02-27T15:25:47Z"
lastCommitAt: "2026-12-21T10:49:36Z"
lastReleaseAt: "2026-03-10T09:21:33Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 33
maintainers: ["mattrobinsonsre", "wnaveed5", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4713f46159a79745872d0ab95494910b520d06348689d2eccd007370711db52/mattrobinsonsre/terrapod"
---

# Terrapod

**A free, open-source alternative to Terraform Enterprise — on your own Kubernetes,
and it works where your network doesn't.**

A self-hosted TACOS: versioned remote state, the run lifecycle, a GPG-signed private
registry, label-based RBAC, OPA policy sets, cost estimation and an immutable audit
log. It implements the slice of the TFE V2 API that `terraform` and `tofu` actually
consume, so moving a workspace across is two lines of the `cloud` block: the
hostname, and `organization = "default"`.

Execution is the part worth looking at. Runners dial out over SSE and create their own
Jobs, so the control plane holds no inbound reach and no Kubernetes access into the
execution cluster. VCS is polled over outbound HTTPS by default; inbound webhooks are
supported and never required — GitHub's are HMAC-signed, GitLab's carry a secret token,
because GitLab does not sign the body — and a webhook only enqueues an immediate poll,
so the integration keeps working where inbound delivery is impossible.
