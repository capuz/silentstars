---
repo: "elcritch/merenda"
name: "merenda"
description: "Full featured cross platform GUI in pure Nim"
readmeQualityOk: true
url: "https://github.com/elcritch/merenda"
language: "Nim"
languages: ["Nim"]
languagePcts: [98]
topics: ["gnustep", "graphical-user-interface", "gui", "openstep", "themes", "ui", "cocoa", "nim", "object-c", "smalltalk"]
stars: 45
forks: 7
openIssues: 3
closedIssues: 49
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-02-17T18:33:07Z"
lastCommitAt: "2026-12-15T14:58:12Z"
lastReleaseAt: "2026-09-07T19:41:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["elcritch", "Buegel26", "lf-araujo"]
openGraphImageUrl: "https://opengraph.githubassets.com/6edb9ec67c3b0fc1421380f71a343cc6093780398b328ec2340882ad29cdc102/elcritch/merenda"
---

# Merenda

Merenda is a desktop GUI toolkit written in Nim, inspired by Cocoa and OpenStep.
It gives you buttons, text editors, tables, menus, and layouts for building desktop
apps, with themes you can change to suit your app. Its public module is called
NimKit: `import merenda/nimkit`.

The project is under active development, targeting macOS, Linux, FreeBSD,
Windows, and [iOS](https://github.com/elcritch/merenda/blob/HEAD/docs/ios.md). [Kosmo](#kosmo), a desktop code editor built
with Merenda, is a way to try it without writing any code.

## How it looks

Merenda draws its own controls, so you can use the same theme across platforms.
Choose a familiar macOS look, glossy Aqua buttons, or something more colorful.
DarkBSD is the default.

## Try Merenda

You'll need Nim 2.2.12 or newer, a C compiler, Git, and a recent
[Atlas](https://github.com/nim-lang/atlas#installation) (0.16.3 or newer).
On Linux and FreeBSD, you'll also need the system libraries for your windowing
and graphics backend. On Windows, use MinGW-w64 GCC.

Clone the repository and run the controls showcase:
