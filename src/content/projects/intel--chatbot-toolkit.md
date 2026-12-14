---
repo: "intel/chatbot-toolkit"
name: "chatbot-toolkit"
description: "Intel® Chatbot Toolkit converts data into actionable insights with excellent TCO. Utilizing Intel Xeon processors ensuring streamlined deployment."
readmeQualityOk: true
url: "https://github.com/intel/chatbot-toolkit"
language: "Python"
languages: ["Python"]
languagePcts: [64]
stars: 8
forks: 13
openIssues: 7
closedIssues: 15
watchers: 0
contributors: 17
recentReleases: 3
createdAt: "2026-09-16T21:26:15Z"
lastCommitAt: "2026-12-14T09:04:05Z"
lastReleaseAt: "2026-12-10T11:17:20Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 71
maintainers: ["kkurzacz-intel", "mik-now", "jpiaseck"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc25e74a6d81b2fcc4528d1c2dd7df07ecd33e7cf72a5880726e6859106487fe/intel/chatbot-toolkit"
---

# Intel® Chatbot Toolkit

**Turn your documents into a governed, production-ready AI assistant on Intel® Platforms. Toolkit Manager installs and operates this toolkit.**

> Ships the Ansible roles, Helm charts, and composable pipeline definitions that deploy a full RAG application - document ingestion, vector search, reranking, guardrails, chat history, and a web UI - wired into the platform's identity, gateway, storage, and observability.

> **Important**
>
> **This repository is not used on its own.**
> [**Toolkit Manager**](https://github.com/intel/toolkit-manager)
> installs and operates it. Toolkit Manager clones this repository to
> `ext/chatbot-toolkit/` and brings up the Kubernetes cluster, the platform services
> (cert-manager, Istio, MetalLB, Envoy Gateway, PostgreSQL, Keycloak,
> SeaweedFS, observability), and [Intel® Inference Toolkit](https://github.com/intel/inference-toolkit) that this toolkit depends on.
> Every command below runs from the **Toolkit Manager repo root**, not from here.

---
