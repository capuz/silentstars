---
repo: "christianh17/ioBroker.bydhvs"
name: "ioBroker.bydhvs"
description: "BYD HVS Battery Adapter for ioBroker"
readmeQualityOk: true
url: "https://github.com/christianh17/ioBroker.bydhvs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["byd", "battery", "adapter", "iobroker", "hvs", "hvm", "byd-hvs", "byd-hvm"]
stars: 20
forks: 16
openIssues: 3
closedIssues: 89
watchers: 4
contributors: 11
recentReleases: 0
createdAt: "2021-02-20T18:06:35Z"
lastCommitAt: "2026-12-24T10:49:15Z"
lastReleaseAt: "2026-05-01T04:45:55Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 72
maintainers: ["arteck", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eab0b2ef56fdb55a9f04c73b3c081d847c99207ab4dd4ecb9765b9c5f880916/christianh17/ioBroker.bydhvs"
---

**Tests:**  




# bydhvs adapter for ioBroker

BYD HVS Battery poll data

## Introduction

This Adapter takes data from a byd PV battery ( https://www.bydbatterybox.com/ ) and puts them into datapoints in the adapter. Unfortunately there is no official API and no documentation, so I used wireshark and a byd-hvs-simulator to try to understand the communication. My adapter simulates the byd-app, sends similar packets to the device and analyses the responses.

## be careful

There are two steps in the beConnect app, in the first step you get the normal data, in the second step you get detail-data for all cells (individual cell temperature and voltage and some more details) To get the detail-data there has to be a delay after one of the data-packets till I can get the result. I think in the meantime alle cells are measured, but I am not sure. I am definitely not sure if you harm your battery with polling this data too often, so be aware: You are on your own risk!

## support for up to 5 modules

Up to 5 HVS Modules are now supported.

## settings

Interval: That's easy: how often (s) shall the data be polled
IP-Adress: Thats self explaining.
