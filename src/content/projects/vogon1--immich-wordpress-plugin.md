---
repo: "vogon1/immich-wordpress-plugin"
name: "immich-wordpress-plugin"
description: "Wordpress plugin for showing Immich albums and photos"
readmeQualityOk: true
url: "https://github.com/vogon1/immich-wordpress-plugin"
language: "PHP"
languages: ["PHP"]
languagePcts: [80]
stars: 11
forks: 1
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-09-27T07:07:58Z"
lastCommitAt: "2026-11-29T12:20:11Z"
lastReleaseAt: "2026-02-16T18:54:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["vogon1"]
openGraphImageUrl: "https://opengraph.githubassets.com/e341026ebdda22aed18b6fa9cbdffd5006f87a36d0c7f3c912246ebe07221f64/vogon1/immich-wordpress-plugin"
---

# Gallery for Immich

This plugin allows you to easily integrate photos and albums from [Immich](https://immich.app/) into your WordPress site.  
A simple way to display galleries without uploading images manually.

**Security & Privacy:** The Immich API key is stored securely in your WordPress database and is only used server-side to fetch photos from your Immich server. The API key is never exposed to website visitors or sent to their browsers. All image requests are proxied through WordPress, keeping your Immich server credentials completely private. Every image URL is signed for the page it is shown on, so the proxy only serves photos your site actually displays, and photos on password-protected or private pages stay behind that password.

**Access Control:** The plugin displays photos and albums based on the permissions of the Immich user account that owns the API key. Only photos and albums that are visible to this specific Immich user will be accessible in WordPress. This means if your Immich server has multiple users, each with their own private collections, only the albums shared with or owned by the API key's user account can be displayed on your WordPress site.
