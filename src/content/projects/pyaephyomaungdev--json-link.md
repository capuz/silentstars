---
repo: "pyaephyomaungdev/json-link"
name: "json-link"
description: "A modern, high-performance web application designed for multilingual localization (i18n) workflows. View, edit, and translate your JSON localization files."
readmeQualityOk: true
url: "https://github.com/pyaephyomaungdev/json-link"
homepage: "https://json-link.pages.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-09-10T07:58:17Z"
lastCommitAt: "2026-12-06T12:23:03Z"
lastReleaseAt: "2026-12-06T12:23:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 60
maintainers: ["pyaephyomaungdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1e452c98b14a09831e45b23a360d27ace156a83617855708b8fa1878b278a82/pyaephyomaungdev/json-link"
fundingLinks: ["GITHUB:https://github.com/pyaephyomaungdev", "OPEN_COLLECTIVE:https://opencollective.com/json-link", "CUSTOM:https://www.buymeacoffee.com/pyaephyomaa"]
discussionCount: 2
---

·
    ·

---

## <a id="quickstart"></a><img src="https://raw.githubusercontent.com/pyaephyomaungdev/json-link/HEAD/.github/assets/icons/zap.svg" width="22" height="22" align="absmiddle" /> Quickstart

### Three ways to use it

**1. Web app.** Open [json-link.pages.dev](https://json-link.pages.dev/) and drop in locale files. Parsing stays in the browser.

**2. Vite devtool.** In a Vite project:

```bash
npx create-jsonlink
```

That patches `jsonLink()` into `vite.config.ts` and scaffolds `src/locales/`. Run the app and open `http://localhost:5173/__jsonlink`. `npx create-jsonlink my-app` scaffolds a new React + Vite project with the same devtool route.

**3. MCP server.** For Cursor, Claude Desktop, or another MCP client:

```bash
npx -y @jsonlink/mcp
```

```json
{
  "mcpServers": {
    "json-link": {
      "command": "npx",
      "args": ["-y", "@jsonlink/mcp"]
    }
  }
}
```

---
