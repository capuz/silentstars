---
repo: "Daronely/metora-tempmail"
name: "metora-tempmail"
description: "Self-hosted temporary inboxes with attachments, scheduled delivery and three interface languages. PHP, MySQL and IMAP."
readmeQualityOk: true
url: "https://github.com/Daronely/metora-tempmail"
homepage: "https://temp.metora.ir"
language: "HTML"
languages: ["HTML", "PHP"]
languagePcts: [60, 40]
topics: ["cpanel", "email", "free", "hosting", "mail", "metora", "tempmail", "ui", "ux", "imap"]
stars: 56
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-16T15:55:09Z"
lastCommitAt: "2026-12-14T14:12:13Z"
lastReleaseAt: "2026-11-17T17:15:00Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 18
maintainers: ["Daronely"]
openGraphImageUrl: "https://opengraph.githubassets.com/1685445309885dbdf99e4d4f47b464a778e65bd7d2538b6d5bea4ccf2b6f9f8c/Daronely/metora-tempmail"
promoted: true
postedAt: "2026-11-17T14:56:18.760Z"
---

## What a mailbox can do

| In the inbox | On the server |
| --- | --- |
| Receive a message and open its attachments | The IMAP poller reads the catch-all mailbox and routes messages by recipient. |
| Compose a reply or schedule it for later | The send endpoint handles outgoing mail. A cron job processes the scheduled queue. |
| Switch languages and themes | The interface supports right-to-left Persian and light or dark themes. |

| Inbox and reading pane | Message composer |
| :---: | :---: |
|  |  |

| Light theme | Admin overview |
| :---: | :---: |
|  |  |

## Before you deploy

Use a mail domain you control and a dedicated catch-all mailbox. Check the host’s outbound mail policy, cron support and database access first. Confirm your retention settings before inviting users. Temporary addresses are unsuitable for long-term account recovery.
