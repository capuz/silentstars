---
repo: "jinxo13/FetchTV-Helpers"
name: "FetchTV-Helpers"
description: "Useful tools for FetchTV"
readmeQualityOk: true
url: "https://github.com/jinxo13/FetchTV-Helpers"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["fetchtv"]
stars: 14
forks: 7
openIssues: 3
closedIssues: 8
watchers: 7
contributors: 1
recentReleases: 0
createdAt: "2020-03-26T11:21:04Z"
lastCommitAt: "2026-12-15T15:08:30Z"
lastReleaseAt: "2022-05-25T12:45:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 40
maintainers: ["jinxo13"]
openGraphImageUrl: "https://opengraph.githubassets.com/b76710f7a3ac5dd6f4baef864769d686afaa110e42ccda86a1cfe85e652d1549/jinxo13/FetchTV-Helpers"
---

# FetchTV Helpers

Browse a Fetch box over UPnP/DLNA and copy free-to-air recordings to a local
folder for Plex or another media player. The tool runs on your local network
without Fetch account credentials. It saves the original MPEG stream and leaves
the recording on the box.

## Quick start

Use Python 3.12 or newer. From the repository root on Linux or macOS, run

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
fetchtv-upnp --info
fetchtv-upnp --recordings --shows
```

On Windows, create the environment with `py -m venv .venv` and activate it in
PowerShell with `.\.venv\Scripts\Activate.ps1`. You can also use
`python -m pip install -r requirements.txt` and run `python fetchtv_upnp.py`
with the same arguments.

Discovery needs multicast access to the box. If it fails, specify the box's
LAN address with `--ip`. The default port is 49152. Use only trusted devices
and networks.

## Browse and download commands

Replace the example address and directory with your own.

- **Provide information about the FetchTV system**
```sh
fetchtv-upnp --info [--ip 192.168.1.10 --port 49152]
```
- **List all recorded items, in JSON format**
