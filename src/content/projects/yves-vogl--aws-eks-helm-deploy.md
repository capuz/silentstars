---
repo: "yves-vogl/aws-eks-helm-deploy"
name: "aws-eks-helm-deploy"
description: "Bitbucket Pipe for deploying Helm Charts to AWS Elastic Kubernetes Service"
readmeQualityOk: true
url: "https://github.com/yves-vogl/aws-eks-helm-deploy"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["aws", "ci-cd", "deployment", "eks", "helm", "kubernetes", "bitbucket-pipe"]
stars: 8
forks: 15
openIssues: 2
closedIssues: 13
watchers: 3
contributors: 5
recentReleases: 1
createdAt: "2020-11-01T12:23:54Z"
lastCommitAt: "2026-12-11T19:55:31Z"
lastReleaseAt: "2026-12-11T14:51:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 88
undervaluedScore: 81
maintainers: ["yves-vogl", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/17535903ace66c41d8f2b31abdaedd5940ef777517699630fb18be9c656490d4/yves-vogl/aws-eks-helm-deploy"
fundingLinks: ["GITHUB:https://github.com/yves-vogl"]
discussionCount: 3
---

# Bitbucket Pipelines Pipe: AWS EKS Helm Deploy

**Documentation:** [yves-vogl.github.io/aws-eks-helm-deploy](https://yves-vogl.github.io/aws-eks-helm-deploy/). The site is versioned with `mike`; `latest` is the current major.

Deploy [Helm](https://helm.sh) charts to [Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html) from [Bitbucket Pipelines](https://bitbucket.org/product/features/pipelines). The pipe builds a kubeconfig for the cluster, then runs `helm upgrade --install`, `helm diff upgrade` or `helm rollback`.

---
