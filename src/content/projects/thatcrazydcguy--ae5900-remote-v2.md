---
repo: "ThatCrazyDcGuy/AE5900_Remote_V2"
name: "AE5900_Remote_V2"
description: "Remote control for the Albrecht AE 5900 CB radio. Allows for full control of the Albrecht AE 5900 CB radio via a web browser. //  Fernbedienung für das CB-Funkgerät Albrecht AE 5900. Ermöglicht die vollständige Steuerung des CB-Funkgeräts Albrecht AE 5900 über einen Webbrowser."
readmeQualityOk: true
url: "https://github.com/ThatCrazyDcGuy/AE5900_Remote_V2"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [58, 39]
topics: ["cb-radio", "flask", "ftdi", "hamradio", "microphone", "mumble", "python3", "rapsberry-pi", "remote-control", "rigcontrol"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2026-03-23T07:47:28Z"
lastCommitAt: "2026-12-14T09:54:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 52
maintainers: ["ThatCrazyDcGuy"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f6767d1a57c5361c4e0195635b3801ee8012381c851c80a41b0c3b31a42f6a6/ThatCrazyDcGuy/AE5900_Remote_V2"
discussionCount: 0
---

# AE5900 Remote Control V2

Wechsle Sprache zu DE: [🇩🇪 Deutsch](https://github.com/ThatCrazyDcGuy/AE5900_Remote_V2/blob/main/README_DE.md)

## ENGLISH VERSION OF README

A LAN/Web Remote Rig Control System for the Albrecht AE-5900 radio, simulating the AMM-500 microphone. This allows the AE5900 to be operated via a web browser in a webinterface.

### The Foreword:

**WARNING!!!** There is a risk that using this equipment may be illegal, depending on the laws of your country.
Consider this with your conscience. I'm not your mother! But anyway, here are some details:

#### Security

Under no circumstances should such an interface be made accessible directly over the internet. Use it within your local network or via a VPN, such as Tailscale.

The web interface is protected by a password. After the update (or a fresh installation) the page asks you to set one at the first visit; the installer can ask for it too (`bash install.sh --with-password`). Forgotten? On the Raspberry Pi: `python3 ae_auth.py --set-password`. The password protects the web interface (ports 5000 and 5443), **not** the other ports below.

The following ports must never be exposed to the outside world:
