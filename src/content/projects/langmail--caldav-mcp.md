---
repo: "langmail/caldav-mcp"
name: "caldav-mcp"
description: "CalDAV MCP server: gives your AI agent the events and tasks of your CalDAV calendars."
readmeQualityOk: true
url: "https://github.com/langmail/caldav-mcp"
homepage: "https://langmail.me/?ref=caldav-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["caldav", "mcp-server", "typescript", "mcp", "ai-agents", "calendar", "icalendar", "claude", "fastmail", "icloud"]
stars: 119
forks: 38
openIssues: 14
closedIssues: 49
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2025-05-16T11:35:54Z"
lastCommitAt: "2026-12-14T10:03:18Z"
lastReleaseAt: "2026-04-09T15:03:14Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 48
maintainers: ["dominik1001", "semantic-release-bot", "langmail-factory-sync[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd757e0d61d8be89a80a9ca5242e4c045eb31873c8e95bfba0de5756b04141d5/langmail/caldav-mcp"
discussionCount: 1
---

<b
		>CalDAV MCP server: gives your AI agent the events and tasks of your CalDAV
		calendars.</b
	><br>
	Your agent lists, creates, updates and deletes events and tasks in one CalDAV
	account or several. It runs over stdio or Streamable HTTP and works with
	CalDAV servers such as Nextcloud, Radicale and iCloud (events only).

		><img
			alt="npm"
			src="https://img.shields.io/npm/v/caldav-mcp?style=flat-square"
		></a
	>
		><img
			alt="CI"
			src="https://img.shields.io/github/actions/workflow/status/langmail/caldav-mcp/release.yml?branch=main&style=flat-square&label=CI"
		></a
	>
		><img
			alt="License"
			src="https://img.shields.io/npm/l/caldav-mcp?style=flat-square"
		></a
	>

		><img
			alt="Join us on Discord"
			src="https://img.shields.io/badge/Join%20us%20on%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white"
			height="40"
		></a
	>

```json
{
	"mcpServers": {
		"caldav-mcp": {
			"command": "npx",
			"args": ["-y", "caldav-mcp"],
			"env": {
				"CALDAV_BASE_URL": "<CalDAV server URL>",
				"CALDAV_USERNAME": "<CalDAV username>",
				"CALDAV_PASSWORD": "<CalDAV password>"
			}
		}
	}
}
```
