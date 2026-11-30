---
repo: "P1c1s/AegisCA"
name: "AegisCA"
description: "Aegis CA is a lightweight, secure, and completely self-contained web application for creating, signing, and managing a Local Certificate Authority (CA) and its corresponding self-signed SSL/TLS certificates."
readmeQualityOk: true
url: "https://github.com/P1c1s/AegisCA"
language: "PHP"
languages: ["PHP", "SCSS", "JavaScript", "CSS"]
languagePcts: [26, 24, 24, 23]
topics: ["certificate-authority", "homelab", "ssl-certificates"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-30T22:42:28Z"
lastCommitAt: "2026-11-30T15:19:18Z"
lastReleaseAt: "2026-08-26T22:47:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 19
maintainers: ["P1c1s"]
openGraphImageUrl: "https://opengraph.githubassets.com/4618efada730de2dbd5a1752d8ee3da2c05c8559a176ade27412cab2a534b350/P1c1s/AegisCA"
---

# Aegis CA 

**Aegis CA** is a lightweight, secure, and completely self-contained web application for creating, signing, and managing a **Local Certificate Authority (CA)** and its corresponding **self-signed SSL/TLS certificates**.

Designed for **developers**, **system administrators**, and **HomeLab** enthusiasts, Aegis CA allows you to independently manage your own **PKI (Public Key Infrastructure)**. A PKI is a system of policies, processes, and technologies used to create, manage, distribute, store, and revoke digital certificates and public-key encryption. By hosting your own local PKI, you can eliminate browser security warnings for internal services (e.g., FreshRSS, Pi-hole, Proxmox, Home Assistant, and many others) without relying on external public certificate authorities.

### Recommended Setup

> ⚠️ **Note on HTTPS Support:** Aegis CA serves its Web Interface strictly over **HTTP (port 80)** by design. It does not terminate SSL/TLS connection natively. To access the web panel securely via HTTPS (`https://aegis-ca.local`), you must place a **Reverse Proxy** (such as Nginx Proxy Manager, Traefik, or Caddy) in front of the container.
