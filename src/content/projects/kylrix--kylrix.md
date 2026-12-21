---
repo: "Kylrix/kylrix"
name: "kylrix"
description: "Zero-knowledge secrets and persistent memory for AI agents."
readmeQualityOk: true
url: "https://github.com/Kylrix/kylrix"
homepage: "https://kylrix.tech"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["collaboration", "crypto", "degoogle", "forms", "notes", "password-manager", "privacy", "productivity", "saas", "tasks"]
stars: 20
forks: 5
openIssues: 1
closedIssues: 20
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-23T14:37:20Z"
lastCommitAt: "2026-12-21T14:40:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["nathfavour"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd0e990f24e26361193850ff71d7549bc38655742b955058b91b4742f484d1fe/Kylrix/kylrix"
discussionCount: 0
---

Open source · Self-hostable · Local-first · Your data stays yours

---

## What it does

Kylrix gives you and your agents two things that are usually missing: safe access to your secrets, and one memory that survives when you switch tools. Both work across the CLI, Claude Code, Codex, Cursor, VS Code, MCP, WebMCP, and the REST API.

- **Encrypted vault with an honest security model.** Passwords and 2FA codes are encrypted on your device before sync. Once you set a master password or passkey, your vault is zero-exposure: the server stores ciphertext it cannot open. Default managed accounts trade that for zero-prompt use—Kylrix can unwrap the managed key until you configure a personal factor, which adopts the existing vault and removes escrow dependence. See [SECURITY.md](https://github.com/Kylrix/kylrix/blob/HEAD/SECURITY.md).
- **Personal keys never leave your machine.** With a personal keychain or a client-side agent key, the key that unlocks secrets stays on your device. The opt-in `X-Kylrix-Agent-Token` server-assisted header mode is documented as a non-zero-exposure trade-off.
