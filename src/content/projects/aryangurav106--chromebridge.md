---
repo: "AryanGurav106/ChromeBridge"
name: "ChromeBridge"
description: "MCP stdio server that lets Claude Code drive your real Chrome window (your logins, your cookies, zero API keys) via a Chrome MV3 extension."
readmeQualityOk: true
url: "https://github.com/AryanGurav106/ChromeBridge"
homepage: "https://chromebridge.aryangurav.com/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [68, 22]
topics: ["agent", "ai-agent", "browser-automation", "chrome", "chrome-devtools-protocol", "chrome-extension", "claude", "claude-code", "mcp", "model-context-protocol"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-08T17:27:34Z"
lastCommitAt: "2026-12-27T15:40:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 49
maintainers: ["AryanGurav106"]
openGraphImageUrl: "https://opengraph.githubassets.com/3149aaa96bf2d9b4a56eb08d0310c98bf742d2adda0fd8eedb46e0e9eef5c080/AryanGurav106/ChromeBridge"
---

# ChromeBridge

### Starts as you.

Let Claude Code drive your **real Chrome** — with your logins, cookies and
extensions already there.

`Open source` · `Apache-2.0` · `No API keys`

---

**This is an open-source Claude-in-Chrome.** Same idea — an agent acting in the
browser you are already signed into, through the same trusted Chrome DevTools
Protocol input. The difference is where it runs, who can read the code, and
what it can do once it is there.

```
> find the default gzip_comp_level in the nginx docs

  browser_batch   tabs_create_mcp → navigate(nginx.org/…/ngx_http_gzip_module)
                  → search_page("gzip_comp_level")
  ⟵  <a "gzip_comp_level"@0>  Syntax: gzip_comp_level level;  |  Default: gzip_comp_level 1;

  The default is 1.                                             2 turns · 4.1 s
```

Claude Code **is** the agent loop, so every model call runs on your Claude
subscription and this server holds no LLM key of its own.
