---
repo: "jhermesn/k8s-homelab"
name: "k8s-homelab"
description: "Template for a declarative single-node Kubernetes homelab: kubeadm, Cilium, Argo CD, Terraform and Ansible."
readmeQualityOk: true
url: "https://github.com/jhermesn/k8s-homelab"
language: "HCL"
languages: ["HCL", "Jinja"]
languagePcts: [53, 26]
topics: ["ansible", "argocd", "cilium", "gitops", "homelab", "kubeadm", "kubernetes", "template", "terraform"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-07-26T00:40:39Z"
lastCommitAt: "2026-12-21T19:50:36Z"
lastReleaseAt: "2026-12-21T19:04:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["jhermesn"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b416350fc0f174082bf38182a3844e064d86d002053b0650b989d7dcb6ef07d/jhermesn/k8s-homelab"
---

A declarative template for a single-node Kubernetes homelab that borrows cheap cloud capacity when it needs it.

## Features

- **kubeadm** on Ubuntu 26.04 LTS, a single node, no kube-proxy.
- **Cilium** (eBPF, Gateway API, Hubble) behind **Cloudflare Tunnel**: no port open on the router.
- **Tailscale** connects the control plane to **AWS Spot workers** that cluster-autoscaler adds and removes.
- **Argo CD** reconciles everything from Git; secrets come from **SSM Parameter Store** through **External Secrets** and **IRSA**.
- **Ansible** converges the OS, **Terraform** creates the AWS and Cloudflare resources (plan on pull request, apply on merge), and Argo CD handles the rest. No hand-maintained scripts.
- **Copier** generates your private site repository and brings later template releases into it.

## Architecture

A request reaches the node without any open port: `cloudflared` keeps an outbound connection to Cloudflare, and Cloudflare Access asks for a login before any admin UI. Inside the cluster, Argo CD pulls the desired state from Git, External Secrets copies secrets from SSM, and cluster-autoscaler adds Spot workers when pods do not fit on the node.
