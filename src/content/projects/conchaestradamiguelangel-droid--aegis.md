---
repo: "conchaestradamiguelangel-droid/aegis"
name: "aegis"
description: "Decoys and inline blocking in front of your web service: bait credentials, high-precision signatures, bans that survive restarts. Self-hosted"
readmeQualityOk: true
url: "https://github.com/conchaestradamiguelangel-droid/aegis"
homepage: "https://aegis-pq.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["cybersecurity", "honeypot", "intrusion-detection", "ml-dsa", "nist", "post-quantum-cryptography", "python", "self-hosted", "ids", "ips"]
stars: 7
forks: 5
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-05-14T21:18:47Z"
lastCommitAt: "2026-12-25T10:43:31Z"
lastReleaseAt: "2026-07-05T17:31:46Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 68
maintainers: ["conchaestradamiguelangel-droid", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc7dbe8ac57049afc5abecbfbcc83dd7bae71e0501119d00102354589120bff7/conchaestradamiguelangel-droid/aegis"
discussionCount: 2
---

# AEGIS — decoys and inline blocking in front of your web service

Automated scanners and attack agents go looking for `/.env`, `/.git/config` or `wp-login.php`.
None of your real users ever will. **AEGIS** is a small reverse proxy that answers those requests
with bait, bans whoever took it, and notices if the fake credential ever comes back.

- **Decoys** on paths no legitimate visitor asks for (`/.env`, `/.git/config`...): the first hit bans
  the IP. PHP, ASP, JSP and WordPress paths, backup archives (`/backup.zip`), `.npmrc` and
  `.gitconfig` only count when your own app answers 404 to them.
- **Bait for the agent era**: scanners now ask for the keys of AI tools (`.claude/`, `.cursor/mcp.json`,
  `.codex/`, `.mcp.json`...). Those are decoys too. `/.well-known/` discovery files are left alone.
  A request another website made the visitor's browser send is refused without banning them.
- **Bait credential**, random per installation: `.env`, VCS and credential-file decoys hand it out.
  If anyone sends it back from any IP, in any header, as a password, in the address or in the body,
  you know it was stolen from a decoy.
