---
repo: "EnigmaCurry/d.rymcg.tech"
name: "d.rymcg.tech"
description: "A collection of self-hosted docker-compose projects with Traefik reverse proxy, integrated auth, and administrative Makefiles for easy maintenance"
readmeQualityOk: true
url: "https://github.com/EnigmaCurry/d.rymcg.tech"
language: "Shell"
languages: ["Shell"]
languagePcts: [56]
topics: ["docker-compose", "docker", "traefik", "self-hosted"]
stars: 68
forks: 8
openIssues: 22
closedIssues: 313
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2021-04-03T21:08:38Z"
lastCommitAt: "2026-12-22T08:58:23Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 50
maintainers: ["cursoragent", "EnigmaCurry", "mcmikemn"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c110f1b1661e3c353eb2b2dddef29d52caed96c09352b2be865fe0c3dc14c3a/EnigmaCurry/d.rymcg.tech"
discussionCount: 5
---

# d.rymcg.tech

d.rymcg.tech is a collection of open-source Docker Compose projects
and command line tools to manage your remote Docker services from your
workstation or by an agent.

## Features

 * Docker can be deployed anywhere, e.g.:
 
   * A public server in the cloud (DigitalOcean droplet, AWS EC2, etc.).
     `d droplet quick` builds a DigitalOcean droplet with DNS, Traefik
     and a wildcard TLS certificate in one step
     ([DIGITALOCEAN.md](https://github.com/EnigmaCurry/d.rymcg.tech/blob/HEAD/DIGITALOCEAN.md)).
   * A public server running at home via direct port forwarding from your
     internet router.
   * A private server (at home or in the cloud) that requires a VPN to connect
     (WireGuard).
   * A public server (at home and/or roaming), without direct port
     forwarding, but accessible with the help of a public (cloud)
     sentry VPN (WireGuard).
   * A [Tor hidden service](https://github.com/EnigmaCurry/d.rymcg.tech/blob/HEAD/tor#readme) — expose any Traefik service
     as a `.onion` address with zero reconfiguration.
