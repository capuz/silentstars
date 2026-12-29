---
repo: "muchdogesec/history4feed"
name: "history4feed"
description: "API that reconstructs full-text RSS and Atom feed archives using the Internet Archive Wayback Machine."
readmeQualityOk: true
url: "https://github.com/muchdogesec/history4feed"
homepage: "https://www.obstracts.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["atom", "rss", "wayback-machine", "rest-api", "feed-archiving"]
stars: 186
forks: 6
openIssues: 0
closedIssues: 76
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-06-12T13:18:27Z"
lastCommitAt: "2026-12-29T17:04:54Z"
lastReleaseAt: "2025-12-03T11:09:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 44
maintainers: ["dylan-dogesec"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/814166823/43e1c0e6-b83c-470c-b599-426fe25fc06a"
---

# history4feed

## Before you begin...

We use history4feed in the web version of Obstracts which includes many additional features over those in this codebase. [You can find out more about the web version here](https://www.obstracts.com/).

## Overview

It is common for feeds (RSS or XML) to only include a limited number of posts. I generally see the latest 3 - 5 posts of a blog in a feed. For blogs that have been operating for years, this means potentially thousands of posts are missed.

There is no way to page through historic articles using an RSS or ATOM feed (they were not designed for this), which means the first poll of the feed will only contain the limited number of articles in the feed. This limit is defined by the blog owner.

history4feed can be used to create a complete history for a blog and output it as an RSS feed.

history4feed offers an API interface that;

1. takes an RSS / ATOM feed URL
2. downloads a Wayback Machine archive for the feed
3. identified all unique blog posts in the historic feeds downloaded
4. downloads a HTML version of the article content on each page
5. stores the post record in the databases
6. exposes the posts as JSON or XML RSS
