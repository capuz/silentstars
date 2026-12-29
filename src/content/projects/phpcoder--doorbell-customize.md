---
repo: "phpcoder/doorbell-customize"
name: "doorbell-customize"
description: "Customization of HiSilicon Linux based Video Doorbells with MQTT and Telegram support"
readmeQualityOk: true
url: "https://github.com/phpcoder/doorbell-customize"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 19
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-04-04T11:56:57Z"
lastCommitAt: "2026-12-29T13:38:37Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 38
maintainers: ["phpcoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/32627701d7fd32c64eb2adba64d5aff08fba75a2e005eb016ebe35ddb8dc398d/phpcoder/doorbell-customize"
---

# Customize HiSilicon Linux based Video Doorbells
This project describes some ideas on customizaiton of Smart Video Doorbells (HiSilicon hi3518ev200 SoC) compatible with YooSee firmware. The project describes how to add new functionality to stock devices:
* Integration with Smart Home System (Home Assistant)
	- sending messages to a MQTT broker triggered by ring button keypress
	- uploading images created on ring button press via FTP
* Direct notifications on ring button press (optional)
	- sending messages to a Telegram bot with attached image
	- sending PushOver notifictions with attached image
* A busybox with extended command set
* Cron job support
	- to reboot the device on schedule
	- clean up image file directories.

Additionally, for extra security it is possible to disable WiFi daemon if the doorbell uses wired network connection.

** Update 2026-12-28 **
* This version uses standard Linux functions to catch the doorbell ring button keypresses *
