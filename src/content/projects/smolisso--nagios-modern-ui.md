---
repo: "smolisso/nagios-modern-ui"
name: "nagios-modern-ui"
description: "A minimal, CSS-only modernization of the Nagios Core web interface."
readmeQualityOk: true
url: "https://github.com/smolisso/nagios-modern-ui"
language: "CSS"
languages: ["CSS", "PHP", "JavaScript"]
languagePcts: [44, 33, 21]
stars: 24
forks: 1
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-01-06T22:49:52Z"
lastCommitAt: "2026-12-29T10:29:09Z"
lastReleaseAt: "2026-04-16T14:36:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 54
maintainers: ["smolisso"]
openGraphImageUrl: "https://opengraph.githubassets.com/79d1a1e0d77ae660f185e5f6b70aa725221f243534c611204eed2af113f2e11c/smolisso/nagios-modern-ui"
---

# Nagios Core Modern UI
A modern Nagios Core frontend refresh built with CSS, PHP and light JavaScript.

This project keeps the original Nagios CGI backend intact while adding standalone modern pages, a redesigned sidebar shell, a custom live dashboard and a modern graph layer backed by the same Nagiosgraph RRD files.

## Access protection

Modern PHP pages and JSON endpoints require a server-authenticated identity before
reading monitoring data. Deploy `modern_ui_security.inc.php` together with the PHP
pages. The gate reads the existing Nagios `config.inc.php` and its configured
`cgi.cfg`; missing or unreadable configuration returns HTTP 503. It preserves
`use_authentication=0`, `default_user_name`, and `use_ssl_authentication=1` with
the server-provided `SSL_CLIENT_S_DN_CN`. Forwarded identity headers are not used.
Keep the existing Apache/Nginx authentication configuration in place, including
protection of static monitoring data such as `live_trend_snapshot.json`.
