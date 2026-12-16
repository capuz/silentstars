---
repo: "nefarius/Vestigo"
name: "Vestigo"
description: "Windows MCP server for driver and application development. It runs as a Windows service and hosts a stateless Streamable HTTP endpoint at /mcp."
readmeQualityOk: true
url: "https://github.com/nefarius/Vestigo"
homepage: "https://nefarius.github.io/Vestigo/"
language: "C#"
languages: ["C#"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-11T17:29:14Z"
lastCommitAt: "2026-12-16T16:44:52Z"
lastReleaseAt: "2026-11-01T21:47:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 66
maintainers: ["nefarius", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/432a34865c52cc7f70d19cc05477e46b9a853244f41a5da4ad11166bf444be0f/nefarius/Vestigo"
fundingLinks: ["GITHUB:https://github.com/nefarius", "PATREON:https://patreon.com/nefarius", "LIBERAPAY:https://liberapay.com/Nefarius", "CUSTOM:https://www.buymeacoffee.com/Nefarius", "CUSTOM:https://paypal.me/NefariusMaximus", "CUSTOM:https://docs.nefarius.at/Donations/"]
---

# <img src="https://raw.githubusercontent.com/nefarius/Vestigo/HEAD/assets/NSS-128x128.png" align="left" />Vestigo

Windows MCP server for driver and application development. It runs as a Windows service and hosts a stateless Streamable HTTP endpoint at `/mcp`.

## Summary

A remote agent uses Vestigo to convert WPP traces, capture ETW, move files, and operate a Windows lab PC: processes, devices, the desktop, and machine state. Trace decoding uses [Nefarius.Utilities.ETW](https://github.com/nefarius/Nefarius.Utilities.ETW) with PDB or TMF files, resolved from an installed binary, the local cache, a configured symbol server, or the built-in `traces` folder. A fresh MSI binds every interface over plain HTTP and generates a bearer token (TLS is optional). `dotnet run` uses the repository `appsettings.json` and stays on loopback without tokens until you add them. Settings are edited in the browser at `http://localhost:5098/config`. Trusted .NET plugins are opt-in. Guides for developers and QA are on the [project site](https://nefarius.github.io/Vestigo/).
