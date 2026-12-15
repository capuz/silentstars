---
repo: "planetf1/sks32kmon"
name: "sks32kmon"
description: "CLI + TUI manager for XikeStor SKS3200-8E2X switches"
readmeQualityOk: true
url: "https://github.com/planetf1/sks32kmon"
homepage: "https://github.com/planetf1/sks32kmon"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli", "networking", "rust", "switch", "tui", "xikestor"]
stars: 21
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 6
createdAt: "2026-07-22T18:02:08Z"
lastCommitAt: "2026-12-15T10:05:50Z"
lastReleaseAt: "2026-12-12T13:03:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 60
undervaluedScore: 44
maintainers: ["planetf1", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01a523bd97dcf68b33d2339aef82095730763c2bb2969cca172a0bfdf0b0518/planetf1/sks32kmon"
---

# sks3200 — XikeStor SKS3200-8E2X Switch Manager

A Rust CLI + TUI tool for managing **XikeStor (兮克) SKS3200-8E2X** switches
remotely. These are 8×2.5G + 2×10G SFP+ web-managed switches with a basic
HTML dashboard — no CLI, no SSH, no SNMP.

**Tested with firmware 2.0.0.3.** Other firmware versions may have different
API behaviour, especially write endpoints.

**Full read-write switch management** matching the official web UI: system info,
port status/statistics, MAC tables (dynamic + static, with search/filter), VLANs
(per-port PVID/frame type, tagged-VLAN database, VLAN port map), STP, loop
protection, IGMP snooping + querier + static router ports, storm control,
port mirroring, trunk/LACP, EEE, network settings, device description, admin
password, and config backup/restore. SFP+ ports (9-10) supported via
`apply_ext_port_setting.json`. Use `--dry-run` to preview changes, or `--mock`
for local offline testing. A TUI dashboard (`monitor`) provides live port
traffic, MAC tables, and an editable config tree.

---
