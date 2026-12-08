---
repo: "ni-c/caldav-mcp"
name: "caldav-mcp"
description: "MCP server for CalDAV calendars: events, tasks and journals over the open standard"
readmeQualityOk: true
url: "https://github.com/ni-c/caldav-mcp"
homepage: "https://caldav-mcp.ni-c.de"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "caldav", "calendar", "icalendar", "llm", "mcp", "mcp-server", "model-context-protocol", "selfhosted", "typescript"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-09-05T10:29:08Z"
lastCommitAt: "2026-12-08T13:43:11Z"
lastReleaseAt: "2026-12-08T13:29:18Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 71
maintainers: ["ni-c", "dependabot[bot]", "jlssmt"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1358076758/d01debdc-1aff-4387-9298-db97760c0a52"
fundingLinks: ["GITHUB:https://github.com/ni-c", "KO_FI:https://ko-fi.com/willithiel", "LIBERAPAY:https://liberapay.com/ni-c"]
discussionCount: 0
---

# caldav-mcp

A [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server for
[CalDAV](https://datatracker.ietf.org/doc/html/rfc4791), the open calendar
standard behind Nextcloud, Radicale, Baikal, SOGo, Fastmail, mailbox.org and
iCloud.

Lets MCP clients like Claude Code, Claude Desktop or Codex work with your
calendar: see what is on, find a free slot, create and change events, keep tasks
and dated notes, and answer an invitation — against your own server, with no
vendor API in between.

Twenty-two tools is the ceiling, not the floor: `CALDAV_ALLOW_TOOLS=essential`
registers a curated seven instead, and a model picks the right tool far more
reliably from seven than from twenty-two — see
[choosing which tools load](#choosing-which-tools-load).
