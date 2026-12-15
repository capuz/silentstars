---
repo: "mage-os/module-shopping-feed"
name: "module-shopping-feed"
description: "Product feed generation for Mage-OS and Magento Open Source. Includes Google Shopping, Local Inventory, Promotions, Meta, Microsoft, TikTok, and Pinterest presets, custom mappings, filters, scheduling, FTP/SFTP delivery, and an optional migration companion for Rocket Shopping Feeds."
readmeQualityOk: true
url: "https://github.com/mage-os/module-shopping-feed"
language: "PHP"
languages: ["PHP"]
languagePcts: [90]
topics: ["adobecommerce", "ecommerce", "extension", "google-shopping", "mage-os", "mage-os-lab", "magento", "magento2", "shopping-feed"]
stars: 18
forks: 4
openIssues: 2
closedIssues: 13
watchers: 0
contributors: 8
recentReleases: 7
createdAt: "2026-08-11T13:34:20Z"
lastCommitAt: "2026-12-15T16:58:11Z"
lastReleaseAt: "2026-10-22T05:12:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 93
undervaluedScore: 53
maintainers: ["mattmacrocket", "dependabot[bot]", "mage-os-ci"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9300703a46f4f2d486a96a9e7f35bf5819363283f5b2c4b54c51fb09f4bd2db/mage-os/module-shopping-feed"
---

# Mage-OS Shopping Feed

`MageOS_ShoppingFeed` turns a Mage-OS or Magento Open Source catalog into product data feeds for Google Shopping, Google Local Inventory, Google Promotions, Meta, Pinterest, TikTok, Microsoft Merchant Center, OpenAI Google-compatible and generic delimited recipients. Merchants define each feed's columns, filters, category taxonomy, schedule and optional FTP or SFTP delivery in the Admin. Cron writes the files under `pub/media/mageos-shopping-feed`. On the storefront, the module can add schema.org microdata for Google Automatic Item Updates, preselect product options from feed deep links, and send Google Ads `view_item` events.

The module consolidates four Rocket Web modules (generic, Google Shopping, Google Local Inventory and Google Promotions) into one independently named package. It has its own Composer name, namespace, module name, tables, configuration paths, routes, cron group, events and output names, so it can be installed beside the original Rocket Web packages without replacing or changing them. Moving from Rocket Shopping Feeds is a separate, explicit step; see [Migrating from Rocket Shopping Feeds](#migrating-from-rocket-shopping-feeds).
