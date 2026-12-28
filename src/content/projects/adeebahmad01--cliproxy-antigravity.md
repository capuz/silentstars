---
repo: "adeebahmad01/cliproxy-antigravity"
name: "cliproxy-antigravity"
description: "CLIProxyAPI dynamic provider that runs Google's official Antigravity CLI (agy) as an OpenAI-compatible Chat Completions provider — no token extraction, auth stays with the official CLI."
readmeQualityOk: true
url: "https://github.com/adeebahmad01/cliproxy-antigravity"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 109
forks: 32
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 18
recentReleases: 6
createdAt: "2026-09-20T15:15:28Z"
lastCommitAt: "2026-12-28T14:28:26Z"
lastReleaseAt: "2026-11-18T23:06:26Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["adeebahmad01", "ivanarifin", "mengnanquq"]
openGraphImageUrl: "https://opengraph.githubassets.com/f74db26685f96895cec440dab6fdc574da8be55dbf87fd8e8b51c421b0fb6944/adeebahmad01/cliproxy-antigravity"
---

# CLIProxy Antigravity

A CLIProxyAPI dynamic provider that runs Google's **official Antigravity CLI (`agy`)** instead of reusing Antigravity OAuth tokens or calling private Antigravity endpoints.

The plugin presents `agy` as an OpenAI-compatible Chat Completions provider inside CLIProxyAPI:

```text
OpenAI-compatible client
        |
        v
    CLIProxyAPI
        |
        v
cliproxy-antigravity plugin
        |
        | spawn official CLI with stdin
        v
       agy
        |
        v
Google Antigravity
```

> **Important**
>
> **Authentication, account sessions, model access, permissions, and communication with Antigravity remain managed by the official agy CLI.**
>
> Unlike alternative proxy integrations that extract, copy, or directly handle Google's OAuth credentials or session tokens, `cliproxy-antigravity` interacts exclusively through the official `agy` CLI's documented headless interface.
