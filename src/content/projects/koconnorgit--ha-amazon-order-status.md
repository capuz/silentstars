---
repo: "koconnorgit/ha-amazon-order-status"
name: "ha-amazon-order-status"
description: "Home Assistant integration to parse Amazon emails and provide order status"
readmeQualityOk: true
url: "https://github.com/koconnorgit/ha-amazon-order-status"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["amazon", "order-management", "home-assistant", "home-automation", "homeassistant"]
stars: 5
forks: 5
openIssues: 1
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-01T00:09:32Z"
lastCommitAt: "2026-12-29T14:35:23Z"
lastReleaseAt: "2026-03-02T14:01:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 62
maintainers: ["koconnorgit"]
openGraphImageUrl: "https://opengraph.githubassets.com/718c08ff45485a6cf72992528bdfee5615de24bc08d0aa2a52d5e066be51aeb6/koconnorgit/ha-amazon-order-status"
---

# Amazon Order Status for Home Assistant

Amazon Order Status tracks your Amazon orders in Home Assistant by reading the order emails Amazon sends you. It connects to your mailbox over IMAP, recognises "Ordered", "Shipped", "Out for delivery" and "Delivered" emails, and exposes the orders in each state as sensors, with a link to each order's tracking page.

Email is used because Amazon has no public API for order tracking.

## Features

* Tracks order status from Amazon's order emails (amazon.com, plus UK "Dispatched" wording; German and French subjects are supported on a best-effort basis).
* Only reads mail sent from Amazon addresses. Mail from other senders is never opened, tracked or marked as read.
* Light on your mail server: after the first scan, each check only looks at messages that arrived since the last one, and only downloads the body of Amazon order emails.
* Sensors keep their last values if the mail server is unreachable.
* Fires an event when an order changes status, for notifications and automations.
* Watches more than one mailbox, with sensors for each and totals across all of them.
* Optional marking of processed order emails as read.
