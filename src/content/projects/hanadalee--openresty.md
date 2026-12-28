---
repo: "HanadaLee/openresty"
name: "openresty"
description: "A High Performance Web Server and CDN Cache Server Based on Nginx and LuaJIT"
readmeQualityOk: true
url: "https://github.com/HanadaLee/openresty"
language: "Perl"
languages: ["Perl"]
languagePcts: [59]
topics: ["docker", "docker-image", "nginx", "openresty"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2024-05-12T13:11:07Z"
lastCommitAt: "2026-12-28T14:31:19Z"
lastReleaseAt: "2026-11-02T05:07:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 80
maintainers: ["HanadaLee"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a60aa01dfca8b5ee861c4fbdb54358d6de698d87cb3d0a162de1492148f4633/HanadaLee/openresty"
---

# Name

OpenResty - A High Performance Web Server and CDN Cache Server Based on Nginx and LuaJIT

# Table of Contents

- [Name](#name)
- [Table of Contents](#table-of-contents)
- [Description](#description)
- [Building](#building)
- [Testing](#testing)
- [Components](#components)
  - [Official OpenResty Bundle](#official-openresty-bundle)
  - [Additional Nginx Modules](#additional-nginx-modules)
  - [Additional Lua Libraries](#additional-lua-libraries)
  - [Other Libraries and Components](#other-libraries-and-components)
- [Additional Features](#additional-features)
  - [Resolver](#resolver)
    - [Named DNS server groups](#named-dns-server-groups)
      - [nameserver](#nameserver)
    - [Extended TTL and stale caching](#extended-ttl-and-stale-caching)
      - [resolver](#resolver-1)
    - [Failover and retry controls](#failover-and-retry-controls)
      - [resolver\_next\_nameserver](#resolver_next_nameserver)
      - [resolver\_next\_nameserver\_timeout](#resolver_next_nameserver_timeout)
      - [resolver\_next\_nameserver\_tries](#resolver_next_nameserver_tries)
  - [Lua](#lua)
    - [Extended Lua APIs](#extended-lua-apis)
      - [ngx.resolve](#ngxresolve)
      -…
