---
repo: "CHTJonas/roombooking"
name: "roombooking"
description: "The ADC Theatre's room booking system"
readmeQualityOk: true
url: "https://github.com/CHTJonas/roombooking"
homepage: "https://roombooking.adctheatre.com"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [73]
topics: ["ruby", "ruby-on-rails", "room-booking", "adc-theatre", "cambridge-university"]
stars: 11
forks: 4
openIssues: 5
closedIssues: 20
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2018-06-19T22:14:36Z"
lastCommitAt: "2026-12-01T21:53:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 73
maintainers: ["dependabot[bot]", "CHTJonas"]
openGraphImageUrl: "https://opengraph.githubassets.com/1686d01aba1f68f4cdbf8d180a37fc82e7e66fa550d22802351729e165703f8b/CHTJonas/roombooking"
---

# ADC Room Booking System

This repository hosts the code for the [ADC Theatre's](https://www.adctheatre.com) new Room Booking System.
The site runs as a [Ruby on Rails](https://rubyonrails.org/) application with background job processing handled by [Sidekiq](https://sidekiq.org/).
[Postgres](https://www.postgresql.org/) is used as the backend database of choice and [Redis](https://redis.io/) to store in-memory data.

## Installation

The officially supported method of installation is a native install.

Installing from source is relatively easy and should work on anything UNIX-like including the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10).
Your system will need a working compatible version of Ruby; [rbenv](https://github.com/rbenv/rbenv) is probably the easiest way to set this up.
You'll also need both Postgres and Redis set up locally which, if you're running Debian or Ubuntu, can be achieved by typing `sudo apt install postgresql redis` at a terminal.
Note that your user account will need `CREATE/DROP DATABASE` privileges for the initial setup, but not thereafter.
