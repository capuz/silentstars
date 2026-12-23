---
repo: "AlexanderMattTurner/agent-glovebox"
name: "agent-glovebox"
description: "A minimal-friction secure experience that lets agents do their work. (beta)"
readmeQualityOk: true
url: "https://github.com/AlexanderMattTurner/agent-glovebox"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 73
forks: 15
openIssues: 49
closedIssues: 914
watchers: 1
contributors: 16
recentReleases: 0
createdAt: "2026-05-24T16:42:35Z"
lastCommitAt: "2026-12-23T10:44:42Z"
lastReleaseAt: "2026-07-12T09:56:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 38
maintainers: ["claude", "mergify[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1248442200/662564c6-6530-4e3d-915c-4ef4aebf3840"
---

# Glovebox

When handling dangerous materials, a chemist doesn't YOLO it barehanded on the open bench. They reach through a _glovebox_.

How do you test an AI agent for misalignment if it can edit the logs you use to judge it?

Glovebox gives agents a real shell for evaluations and coding. Separate VMs enforce the rules and record the evidence, even when the agent tries to cover its tracks.

- **Contain the agent.** Each session gets three Kata Containers microVMs, and the agent works in one of them. [Cloud Hypervisor](https://github.com/AlexanderMattTurner/agent-glovebox/blob/HEAD/sandbox/vmm-wrapper/vmm-wrap.bash) runs each VM unprivileged in its own Landlock jail with a restricted view of the host filesystem. Claude Code edits a copy of your project.
- **Control network access.** The agent's VM has no network card. Envoy runs in a separate gateway VM, enforces [destination rules](https://github.com/AlexanderMattTurner/agent-glovebox/blob/HEAD/docs/configuration.md#expanding-network-access) and adds credentials to approved requests. Allowed destinations can still receive sensitive data.
