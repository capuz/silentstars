---
repo: "traPtitech/manifest"
name: "manifest"
description: "k8s manifests ☸ for traP services"
originalDescription: "k8s manifests ☸ for traP services"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/traPtitech/manifest"
language: "HTML"
languages: ["HTML", "Shell", "Go"]
languagePcts: [43, 24, 22]
topics: ["kubernetes", "k8s", "argocd"]
stars: 12
forks: 5
openIssues: 33
closedIssues: 52
watchers: 4
contributors: 62
recentReleases: 0
createdAt: "2023-05-21T04:33:00Z"
lastCommitAt: "2026-12-28T13:34:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 68
maintainers: ["trap-renovate[bot]", "cp-20", "uni-kakurenbo"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9c5b83ac03fe3df414e3e565822eabd331bc02f0a29f5b4735228d61a0f98f5/traPtitech/manifest"
---

# manifest

Kubernetes manifest files

Changes to the main branch are automatically deployed to the production environment by ArgoCD.

## Important: Operations during server migration

We are currently migrating from the ConoHa VPS to the Sakura VPS.

Operations during the migration:

- Apps running on ConoHa
  - Managed in `applications/application-set.yaml`
  - Apps already migrated to Sakura have `exclude: true` set
- Apps running on Sakura
  - Managed in `sakura-applications/application-set.yaml`
  - Apps named `sakura-*` are added automatically (they are excluded from ConoHa)
  - Others are added in order as they are migrated

## Updating service images

After an image is published, the [reusable workflow](https://github.com/traPtitech/manifest/blob/HEAD/.github/workflows/update-images.yaml) verifies the images of the registered Deployments and commits any differences directly to `main`. See the [service registration, OIDC and fixed SHA update/rollback procedure](https://github.com/traPtitech/manifest/blob/HEAD/.github/image-updates/README.md).
