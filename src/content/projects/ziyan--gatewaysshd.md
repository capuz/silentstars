---
repo: "ziyan/gatewaysshd"
name: "gatewaysshd"
description: "Gateway SSH Daemon"
readmeQualityOk: true
url: "https://github.com/ziyan/gatewaysshd"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 13
forks: 7
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2015-08-19T04:39:31Z"
lastCommitAt: "2026-12-08T18:02:05Z"
lastReleaseAt: "2026-12-03T01:44:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 75
undervaluedScore: 50
maintainers: ["ziyan", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3e35fda763f36a2c8fbc96e778a3f66b47aee926be229b2713518291ad2cc28/ziyan/gatewaysshd"
---

# gatewaysshd

`gatewaysshd` is a daemon that provides a meeting place for all your SSH
tunnels. It is especially useful when you have many hard-to-reach machines
running behind firewalls and NAT, and you want to reach services on them over
SSH from anywhere in the world — without opening a single inbound port on
those machines.

## How it works

Machines behind firewalls keep a persistent SSH connection to the gateway and
remote-forward the ports they want to expose, giving each one a service name:

```
workstation$ ssh -T -N workstation@gateway -R ssh:22:localhost:22 -R web:80:localhost:80
```

The gateway does **not** actually open those ports on the server. Forwarded
ports are a virtual concept: the gateway just remembers who advertised what,
and connects the two ends internally when another client asks for the
service. This relieves you of assigning and managing real port numbers on the
server.

From anywhere else, a service is addressed as `service.username`, like a
hostname:

```
laptop$ ssh -T -N username@gateway -L 2222:ssh.workstation:22
laptop$ ssh -p 2222 localhost
```
