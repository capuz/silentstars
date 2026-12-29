---
repo: "hyperkitapp/hyperkit"
name: "hyperkit"
description: "Native chrome for LiveView apps, declared by the server"
readmeQualityOk: true
url: "https://github.com/hyperkitapp/hyperkit"
homepage: "https://hyperkitapp.github.io/hyperkit/"
language: "Swift"
languages: ["Swift"]
languagePcts: [74]
stars: 16
forks: 0
openIssues: 19
closedIssues: 10
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-21T03:11:48Z"
lastCommitAt: "2026-12-28T23:14:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 40
maintainers: ["bradgessler"]
openGraphImageUrl: "https://opengraph.githubassets.com/57549680e1a9ca064213d3ea0eb7fff68cd086b1f3ce1a695779c3e7e60bfe64/hyperkitapp/hyperkit"
---

# Hyperkit

Native chrome for server-rendered web apps on iOS, iPadOS and macOS: Phoenix
LiveView, Rails with Turbo, or plain pages from any server. Your pages stay
HTML in a web view. The frame around them (tab bar, navigation stack, sheets,
toolbar, back button) is drawn by SwiftUI, from what the server says in the page.

> **The web view stays. Only the chrome goes native.**
> **The server declares its chrome. The client renders it. The client never routes.**

There is no route table in the app and no path configuration file to keep in step
with the server. A declaration travels with the response it describes, so shipping a
new screen is a deploy, not an App Store review.

Hyperkit runs iPhone, iPad and Mac apps in production today. It is early: the API will move, and the examples in the code
comments still read like the app it grew up in.

## Start with a prompt

Paste [PROMPT.md](https://github.com/hyperkitapp/hyperkit/blob/HEAD/PROMPT.md) into the coding agent you use, in your web app's
repository. It reads this guide and the protocol, marks up the navigation you
already render, makes the Xcode project, and checks the result in the simulator
and in a browser.
