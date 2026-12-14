---
repo: "langmail/imap-mcp"
name: "imap-mcp"
description: "IMAP MCP server: your AI agent searches, reads, files, drafts and sends email in any IMAP mailbox."
readmeQualityOk: true
url: "https://github.com/langmail/imap-mcp"
homepage: "https://langmail.me/?ref=imap-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["imap", "mcp", "mcp-server", "typescript", "ai-agents", "email", "email-drafts", "claude", "cursor", "fastmail"]
stars: 15
forks: 2
openIssues: 7
closedIssues: 44
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2025-06-25T09:15:37Z"
lastCommitAt: "2026-12-14T09:56:18Z"
lastReleaseAt: "2026-12-04T09:05:54Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 96
undervaluedScore: 79
maintainers: ["dominik1001", "semantic-release-bot", "langmail-factory-sync[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bccbbc4f4b37c84a564778e667eb60400014f37de50771c42b1666d12ebd9f5/langmail/imap-mcp"
---

Your agent finds and reads mail in every folder with <code>search_emails</code>, <code>get_email</code> and <code>get_thread</code>, files them with <code>archive_emails</code>, <code>move_emails</code> and <code>trash_emails</code>, marks them with <code>mark_emails</code>, saves drafts for you to review with <code>create_draft</code>, lists and reads them back with <code>list_drafts</code> and <code>get_draft</code>, edits one with <code>update_draft</code>, deletes one with <code>delete_draft</code>, and sends them with <code>send_draft</code> once you approve, or replies and forwards in one step with <code>reply_to_message</code> and <code>forward_message</code>, when an SMTP server is set. It works with any IMAP server that accepts a password login and with any MCP client that starts local servers, such as Claude Desktop, Claude Code or Cursor.

```json
{
  "mcpServers": {
    "imap": {
      "command": "npx",
      "args": ["-y", "imap-mcp"],
      "env": {
        "IMAP_HOST": "imap.example.com",
        "IMAP_PORT": "993",
        "IMAP_USERNAME": "you@example.com",
        "IMAP_PASSWORD": "<app password>",
        "IMAP_USE_SSL": "true"
      }
    }
  }
}
```
