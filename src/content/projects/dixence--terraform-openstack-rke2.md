---
repo: "dixence/terraform-openstack-rke2"
name: "terraform-openstack-rke2"
description: "Easily deploy a high-availability RKE2 Kubernetes cluster on OpenStack providers like Infomaniak and OVH."
readmeQualityOk: true
url: "https://github.com/dixence/terraform-openstack-rke2"
homepage: "https://registry.terraform.io/modules/dixence/rke2/openstack/latest"
language: "HCL"
languages: ["HCL", "Python"]
languagePcts: [42, 37]
topics: ["kubernetes", "rke2", "openstack", "infomaniak", "ovh", "terraform", "cloud-init", "s3", "persistent-storage", "cloud-storage"]
stars: 38
forks: 27
openIssues: 0
closedIssues: 12
watchers: 6
contributors: 8
recentReleases: 0
createdAt: "2021-10-12T18:50:52Z"
lastCommitAt: "2026-12-26T23:42:45Z"
lastReleaseAt: "2023-12-29T16:32:32Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_hub", "fork_magnet"]
healthScore: 91
undervaluedScore: 48
maintainers: ["dixence[bot]", "zifeo", "Sabian-A"]
openGraphImageUrl: "https://opengraph.githubassets.com/10b491489eff754c10f05665fb3257be8fe9bad52b5d35eb00346edf8d4d5b38/dixence/terraform-openstack-rke2"
discussionCount: 48
---

# Terraform RKE2 OpenStack

> **Important**
>
> This repository moved from [zifeo/terraform-openstack-rke2](https://github.com/zifeo/terraform-openstack-rke2) to [dixence/terraform-openstack-rke2](https://github.com/dixence/terraform-openstack-rke2). It is the same module, with its history, releases and registry versions, now maintained by the [Dixence](https://dixence.dev) team. Use `source = "dixence/rke2/openstack"`.

Easily deploy a high-availability RKE2 Kubernetes cluster on OpenStack providers
(e.g. [Infomaniak](https://www.infomaniak.com/fr/hebergement/public-cloud),
[OVH](https://www.ovhcloud.com/fr/public-cloud/), etc.). This project aims at
offering a simple and stable distribution rather than supporting all
configuration possibilities.

Inspired and reworked from
[remche/terraform-openstack-rke2](https://github.com/remche/terraform-openstack-rke2)
to add an easier interface, high-availability, load-balancing and sensible
defaults for running production workload.
