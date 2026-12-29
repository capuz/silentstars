---
repo: "onozaty/redmine_issue_assign_notice"
name: "redmine_issue_assign_notice"
description: "It is a plugin of Redmine that notifies Slack, Rocket.Chat, Teams, Google Chat, Mattermost, etc. that the issue assignee changed."
readmeQualityOk: true
url: "https://github.com/onozaty/redmine_issue_assign_notice"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [91]
topics: ["redmine"]
stars: 29
forks: 14
openIssues: 0
closedIssues: 20
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2020-11-30T15:24:35Z"
lastCommitAt: "2026-12-29T05:33:19Z"
lastReleaseAt: "2023-12-14T15:33:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 86
undervaluedScore: 50
maintainers: ["onozaty", "motoshinic"]
openGraphImageUrl: "https://opengraph.githubassets.com/801459407b36a4451515270616a1687df53e3217fd3ff34fd3746cdf1fa9a21f/onozaty/redmine_issue_assign_notice"
fundingLinks: ["GITHUB:https://github.com/onozaty"]
---

# Redmine issue assign notice plugin

It is a plugin of [Redmine](http://www.redmine.org) that notifies Slack, Rocket.Chat, Teams, Google Chat, Mattermost, etc. that the issue assignee changed.

## Installation

Clone this repository to the Redmine plugin directory, and restart Redmine.

```
cd {RAILS_ROOT}/plugins
git clone https://github.com/onozaty/redmine_issue_assign_notice.git
```

## Usage

From the plugin's configuration screen, configure the settings for notifications.

In the "Notice URL", enter the URL of the Incoming Webhook created in the destination (Slack, Rocket.Chat, etc.).

When the assignee changed, the webhook set in the "Notice URL" will be executed and the following message will be posted.

The content of the message is as follows.

* Line #1: Information on change of assignee
* Line #2: Project name, tracker, ticket number, title, status
* Line #3: New ticket creation: description, ticket modification: note (up to 200 characters)
