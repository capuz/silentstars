---
repo: "rubyforgood/awbw"
name: "awbw"
description: "This project is the Portal for the nonprofit A Windows Between Worlds. The Portal offers a place for workshop leaders to find information about Workshops and Resources, be informed of CommunityNews, Stories, and Events, and as the project evolves -- to connect with one another."
readmeQualityOk: true
url: "https://github.com/rubyforgood/awbw"
language: "Ruby"
languages: ["Ruby", "HTML"]
languagePcts: [73, 25]
stars: 16
forks: 28
openIssues: 103
closedIssues: 437
watchers: 3
contributors: 33
recentReleases: 0
createdAt: "2025-05-21T22:21:12Z"
lastCommitAt: "2026-12-08T13:34:30Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 76
maintainers: ["maebeale", "jmilljr24"]
openGraphImageUrl: "https://opengraph.githubassets.com/0bc00ab4d80e474be0f4b45a6538fa95399a847bb34c110f2fed075e59353ed5/rubyforgood/awbw"
---

# awbw-portal

This project is the Portal for [A Window Between Worlds](https://www.awbw.org). The Portal
offers a place for workshop leaders to find information about Workshops and Resources,
be informed of CommunityNews, Stories, and Events, and as the project evolves -- to connect with one another.

## Architecture Overview

This is a Rails 8.1.0 application built with:

- **Authentication**: Devise for user authentication with API token support
- **Frontend**: Tailwind for styling
- **Database**: MySQL with ActiveRecord ORM
- **Cache**: [solid_cache](https://github.com/rails/solid_cache)
- **Background Jobs**: [solid_queue](https://github.com/rails/solid_queue)
- **File Uploads**: ActiveStorage with DigitalOcean Spaces storage
- **Email**: ActionMailer for transactional emails (*TODO* Need to configure smtp creds)
- **API**: JSON API with JWT authentication
