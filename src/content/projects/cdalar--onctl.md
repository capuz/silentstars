---
repo: "cdalar/onctl"
name: "onctl"
description: "🤖 manage virtual machines 🖥️ in multi cloud ☁️"
readmeQualityOk: true
url: "https://github.com/cdalar/onctl"
homepage: "https://onctl.sh"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["cli", "cloud", "devops", "rapid-prototyping", "rapid-provisioning"]
stars: 49
forks: 3
openIssues: 0
closedIssues: 11
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-04-14T21:50:15Z"
lastCommitAt: "2026-12-24T10:46:18Z"
lastReleaseAt: "2023-12-21T10:08:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 57
maintainers: ["cdalar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab4ffc6dd0c7513330d4cb42cf288c7406a8a7d57c15a13aa3d6001925d54363/cdalar/onctl"
---

# Onctl

`onctl` runs virtual machines on many clouds, and coding agents on them.

Documentation: 🌍 https://onctl.sh

## What onctl does

- 🌍 **VMs in seconds on many clouds**: aws, azure, gcp, hetzner, ovh. `onctl up`, `onctl ssh`, `onctl ls`, `onctl destroy`, with your SSH key set up for you.
- 📦 **Hosted boxes**: microVMs from [boxctl.io](https://boxctl.io), with no cloud account to set up. Run `onctl login` once, then `onctl create -p boxes`. See [Hosted boxes](https://onctl.sh/docs/boxes).
- 🤖 **Coding agents on a box**: `onctl agent` runs Claude Code or OpenCode on a fresh box with your repository on it, and gives you back the work as git or a pull request. See [Agent](https://onctl.sh/docs/agent).
- 🖥️ **A terminal UI**: run bare `onctl` to get a Board of tasks on your repos with the agents working on them, and your VMs, k9s-style. See [TUI](https://onctl.sh/docs/tui). To try it in a browser with nothing installed, go to [onctl.sh/play](https://onctl.sh/play/).
- 🔥 **Local sandboxes**: Firecracker (`fc`) and Cloud Hypervisor (`ch`) microVMs on Linux, Apple container (`ac`) on a Mac, and [NVIDIA OpenShell](https://github.com/NVIDIA/OpenShell) gateways (`openshell`).
