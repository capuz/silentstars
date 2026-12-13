---
repo: "CharlesNg35/shellcn"
name: "shellcn"
description: "Self-hosted infrastructure access gateway for SSH, containers, Kubernetes, databases, desktops, and more in one audited web UI. Single Go binary."
readmeQualityOk: true
url: "https://github.com/CharlesNg35/shellcn"
homepage: "https://charlesng35.github.io/shellcn/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [55, 32]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-04T08:00:18Z"
lastCommitAt: "2026-12-13T19:24:35Z"
lastReleaseAt: "2026-12-13T14:58:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 66
maintainers: ["paradoxe35", "CharlesNg35"]
openGraphImageUrl: "https://opengraph.githubassets.com/b42a99764d65e70471dde206b95429d9a1f9d929a83f6c3a1364059a6798a08d/CharlesNg35/shellcn"
---

---

ShellCN is a single Go binary that gives you one secure, audited place to reach all your
servers, containers, databases, and desktops. Run it, open a browser, and you're in.

It ships with **20 built-in protocols**. Add more via plugins or Marketplace:

- **Shells**: SSH
- **File transfer**: SFTP, FTP/FTPS, SMB, WebDAV, S3
- **Containers & clusters**: Docker, Swarm, Podman, Kubernetes, Proxmox
- **Remote desktops**: VNC, RDP
- **Databases**: PostgreSQL, MySQL, MongoDB, Redis
- **Observability**: server monitoring
- **Directory**: LDAP

## Quick start

Each needs a master key (it encrypts stored credentials) and a first admin login, then open
**http://localhost:8081** and sign in. Reuse the same master key on restart, or stored
credentials can't be decrypted.

### Docker, one command

Data and session recordings live in `/data`, so mount a volume there.

```sh
docker run -d --name shellcn -p 8081:8081 \
  -v shellcn-data:/data \
  -e SHELLCN_MASTER_KEY="$(openssl rand -base64 32)" \
  -e SHELLCN_BOOTSTRAP_ADMIN_USERNAME=admin \
  -e SHELLCN_BOOTSTRAP_ADMIN_PASSWORD=change-me \
  ghcr.io/charlesng35/shellcn:latest
```

### Docker Compose

Save this as `docker-compose.yml`:
