---
repo: "jaroschek/home-assistant-eaton-epdu"
name: "home-assistant-eaton-epdu"
description: "Custom Home Assistant integration for Eaton ePDU devices and sensors through SNMP."
readmeQualityOk: true
url: "https://github.com/jaroschek/home-assistant-eaton-epdu"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["eaton", "epdu", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "snmp", "eaton-epdu"]
stars: 5
forks: 4
openIssues: 5
closedIssues: 8
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2022-08-29T14:11:46Z"
lastCommitAt: "2026-12-28T07:55:34Z"
lastReleaseAt: "2024-10-07T04:04:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 83
undervaluedScore: 79
maintainers: ["jaroschek", "mattrcampbell", "joegross"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ceec50d5b3edd6f76cc6cbc357c5e5169af476631c49f902dab18dd44ca4037/jaroschek/home-assistant-eaton-epdu"
fundingLinks: ["GITHUB:https://github.com/jaroschek"]
---

# Eaton ePDU integration for Home Assistant

Custom Home Assistant integration for Eaton ePDU devices and sensors through SNMP.

## Install
### HACS
The easiest way to install this component is by clicking the badge below, which adds this repo as a custom repo in your HASS instance.

You can also add the integration manually by copying `custom_components/eaton_epdu` into `<HASS config directory>/custom_components`

## Polling interval

Set **Update interval** when adding an ePDU or editing its options. Enter whole seconds
(minimum 5, default 60). Each poll refreshes all units and outlets on the same connection.
Shorter intervals increase SNMP traffic, especially on daisy chains.

Existing intervals of 1 to 4 seconds are raised to 5 seconds. An old value of 0 resets
to 60 seconds. To disable automatic polling, use the entry's system options in Home Assistant.
