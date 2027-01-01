---
repo: "ServeurpersoCom/kiss"
name: "kiss"
description: "One C++ agent core with no thread, socket or clock: native on a server, WebAssembly in a single HTML file that also runs on its own, microcontrollers next. A web harness for LLMs with no settings panel: the model configures it through a Cisco IOS style CLI, and every way out asks you first. Shells, files and MCP on Linux, macOS and Windows."
readmeQualityOk: true
url: "https://github.com/ServeurpersoCom/kiss"
language: "C++"
languages: ["C++"]
languagePcts: [78]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-10-09T20:15:07Z"
lastCommitAt: "2027-01-01T11:39:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["ServeurpersoCom"]
openGraphImageUrl: "https://opengraph.githubassets.com/e46877a8d225a036aabcad60cd55303cbeb9e765817273946a6c0d5591e5f247/ServeurpersoCom/kiss"
---

# KiSS

**A web harness with no settings panel. You talk; the model sets up the page.**

One HTML file, no account, plus an optional C++ server per machine. Give it one endpoint, yourself
or through the `client.conf` of the site, and the model bootstraps the rest: other endpoints, MCP
servers, tools, style, typed by the model itself in a CLI modeled on Cisco IOS. Anything that opens
a way out of the page waits for your yes, and a key goes from your keyboard to the page, never
through the model.

```
you     add Hugging Face, I have a token, and go light

KiSS    set endpoints url hf https://router.huggingface.co/v1
        set endpoints key hf
        set style bg #faf9f5
        set style fg #141413

        Value of endpoints key hf
        [ ************ ]  [ OK ]  [ Cancel ]

        Allow this change?
        + set endpoints url hf https://router.huggingface.co/v1
        [ Once ]  [ Refuse ]

        ! the user typed endpoints key hf
        + ! endpoints key hf is set
        + set endpoints url hf https://router.huggingface.co/v1
        - set style bg "oklch(0.17 0.005 260)"
        + set style bg #faf9f5
        - set style fg #f2f1ef
        + set style fg #141413
```
