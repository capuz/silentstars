---
repo: "atinfinity/fastdds_transport_viz"
name: "fastdds_transport_viz"
description: "Shows which Fast DDS transport (UDPv4 / SHM / data-sharing) each ROS 2 topic uses, and why"
readmeQualityOk: true
url: "https://github.com/atinfinity/fastdds_transport_viz"
homepage: "https://atinfinity.github.io/fastdds_transport_viz/"
language: "C++"
languages: ["C++", "Python", "JavaScript"]
languagePcts: [44, 27, 22]
topics: ["cli", "data-sharing", "dds", "discovery", "fast-dds", "fastdds", "network-diagnostics", "robotics", "ros2", "ros2-jazzy"]
stars: 16
forks: 1
openIssues: 10
closedIssues: 200
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-09-04T14:53:56Z"
lastCommitAt: "2026-12-12T18:55:41Z"
lastReleaseAt: "2026-12-05T06:19:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["atinfinity"]
openGraphImageUrl: "https://opengraph.githubassets.com/edec8ba0f79ca666d6b58dc88e4d327a3aeae331b47b5d819d69878aa892fdea/atinfinity/fastdds_transport_viz"
---

# fastdds_transport_viz

English | [日本語](https://github.com/atinfinity/fastdds_transport_viz/blob/HEAD/README.ja.md)

Documentation site: <https://atinfinity.github.io/fastdds_transport_viz/>

Shows **which Fast DDS transport each ROS 2 topic is communicated over** — UDPv4,
UDPv6, TCP, shared memory (SHM) or zero-copy data-sharing — **and why**.

The [web viewer](https://github.com/atinfinity/fastdds_transport_viz/blob/HEAD/docs/web-viewer.md): an arrow per pair of nodes and transport, and what is right or wrong with the
selected one (above: the detailed view, with the details pane on the right).

- *Is this topic really on shared memory?* The transport of every writer → reader pair.
- *Why not?* [Reason codes](https://github.com/atinfinity/fastdds_transport_viz/blob/HEAD/docs/glossary.md) for every verdict.
- *What do I change?* The remedy of each code, and the configuration that applies it.

A talker and a listener on one machine, the listener left on UDP by `FASTDDS_BUILTIN_TRANSPORTS`.
The table names the cause and the fix; restarted without that variable, the pair is on SHM:
