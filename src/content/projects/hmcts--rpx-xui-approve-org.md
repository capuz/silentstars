---
repo: "hmcts/rpx-xui-approve-org"
name: "rpx-xui-approve-org"
description: "RDP admin console is to manage organisations and activate pending ones"
readmeQualityOk: true
url: "https://github.com/hmcts/rpx-xui-approve-org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["jenkins-cft", "jenkins-cft-j-z"]
stars: 6
forks: 3
openIssues: 1
closedIssues: 0
watchers: 11
contributors: 77
recentReleases: 0
createdAt: "2019-04-25T09:08:39Z"
lastCommitAt: "2026-11-30T12:34:35Z"
lastReleaseAt: "2020-03-30T07:59:58Z"
status: "thriving"
tags: ["legacy_hero", "community_watch"]
healthScore: 79
undervaluedScore: 59
maintainers: ["renovate[bot]", "Josh-HMCTS", "andyg-cgi"]
openGraphImageUrl: "https://opengraph.githubassets.com/221e4a55fb52116084f2a7de8c94097df8b4c27ca81860718086082838b2cc9b/hmcts/rpx-xui-approve-org"
---

# Approve Organisation 

Local development, configuration, and test guidance for `rpx-xui-approve-org`.

To run the application locally please make sure you follow the prerequisite task of
Setting up Secrets locally as documented below.

Then follow:
## Startup the Node service locally

1. Make sure you have local-development.json within /config, if you do not you can get this from an XUI team member.
2. Start the Node service locally using: 
`export IDAM_SECRET=* && export S2S_SECRET=* && export NODE_CONFIG_DIR=../config && export NODE_CONFIG_ENV=development
&& export ALLOW_CONFIG_MUTATIONS=1 && npm run start:node`

Explanation:

NODE_CONFIG_DIR tells the machine where the configuration for the Node application is located.
NODE_CONFIG_ENV=development sets the machine so that the config that is used is local-development.json

@see https://github.com/lorenwest/node-config/wiki/Configuration-Files

## Startup the Angular service locally 

Run `yarn start:ng` to start up the UI.

## Running unit tests

Run `yarn test` to execute Angular unit tests.
Run `yarn test:node` to execute Node unit tests.
Both are run on the build pipelines.
