---
repo: "V33RU/tcpk"
name: "tcpk"
description: "Thick client penetration testing and MSIX security audit toolkit for Windows. Audits .NET, Electron and native binaries: static and runtime checks, IL-verified findings, computed CVSS v4.0, CWE/ATT&CK mapping, SBOM, HTML/Excel reports. PowerShell engine, GUI, MCP server and agentic AI triage."
readmeQualityOk: true
url: "https://github.com/V33RU/tcpk"
homepage: "https://v33ru.github.io/tcpk/"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [97]
topics: ["appsec", "cvss", "mcp-server", "msix", "offensive-security", "penetration-testing", "pentesting", "powershell", "reverse-engineering", "sbom"]
stars: 27
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-31T06:29:33Z"
lastCommitAt: "2026-12-19T09:25:54Z"
lastReleaseAt: "2026-06-17T15:36:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 42
maintainers: ["V33RU"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cbd11814d29466f5f54e3e4f4dc326d99a484cc8594c7774218db5a235389e3/V33RU/tcpk"
discussionCount: 0
---

Security audits for Windows desktop applications

---

TCPK inspects Windows applications and packages, collects evidence, and produces reports for security reviewers and developers. It covers native Windows binaries, .NET, Electron, and WebView2 applications.

**Quick start**

Use TCPK only on software you own or have explicit permission to test. The standard static audit requires Windows and PowerShell. Some runtime checks require administrator access.

~~~powershell
git clone https://github.com/V33RU/tcpk.git
cd tcpk
.\TCPK.bat
~~~

1. Keep the downloaded folder intact and accept the authorized-use prompt.
2. Select an application folder, executable, or package.
3. Choose **Run Audit**, then open the dashboard to review findings and supporting evidence.

**Online lookups** are enabled by default. TCPK sends component identifiers and versions to advisory services. An identifier can include a private assembly name. Use `-Offline` in PowerShell to skip CVE, deprecation, and version lookups.

~~~powershell
Import-Module .\TCPK\TCPK.psd1 -Force
Invoke-TcpkAudit -Target 'C:\Path\To\App' -Acknowledge
~~~
