---
repo: "chteau/rbx-native"
name: "rbx-native"
description: "Unofficial, native Roblox Studio–style editor written in Rust with GPUI and wgpu. It opens, renders and edits .rbxl/.rbxlx places, and ships its own parsers, reflection database and sandboxed Luau runtime."
readmeQualityOk: true
url: "https://github.com/chteau/rbx-native"
homepage: "https://rbxnative.chteau.bzh/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 32
forks: 8
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 5
recentReleases: 6
createdAt: "2026-09-14T20:36:03Z"
lastCommitAt: "2026-11-30T19:30:53Z"
lastReleaseAt: "2026-11-29T05:38:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 51
maintainers: ["chteau"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffc81be11b221e59beba84d12c89e82012c0410ff89d9af23f72aef9e41f981d/chteau/rbx-native"
---

rbx-native

rbx-native is a Roblox Studio replacement for Linux and Windows, written from
scratch in Rust. It reads and writes place and model files (binary and XML),
renders them with wgpu, runs Luau, talks to Open Cloud, and the editor tries
to look and feel as close to Studio as I can get it.

This is an unofficial community project. It isn't affiliated with or endorsed
by Roblox Corporation, and "Roblox" is their trademark.

## Status

Pre-alpha, but moving fast. The file format side (`rbx_dom`, `rbx_binary`,
`rbx_xml`, `rbx_reflection`, `rbx_mesh`) is solid and round-trip tested on
real files. The viewer (`rbx_viewer`) and the editor (`rbx_studio`, binary
`rbxstudio`) work on real places: you can open them, edit them, script them,
animate rigs and playtest. A lot is still approximated or missing though.
[ROADMAP.md](https://github.com/chteau/rbx-native/blob/HEAD/ROADMAP.md) has the full list of what's done, what's faked and
what's out of scope on purpose.
