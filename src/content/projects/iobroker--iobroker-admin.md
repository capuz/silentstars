---
repo: "ioBroker/ioBroker.admin"
name: "ioBroker.admin"
description: "user interface for configuration and administration"
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.admin"
homepage: "https://iobroker.net"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [77, 20]
topics: ["iobroker", "administration", "configuration", "monitoring", "smarthome", "home-automation"]
stars: 299
forks: 94
openIssues: 163
closedIssues: 2280
watchers: 19
contributors: 99
recentReleases: 0
createdAt: "2014-08-20T15:23:02Z"
lastCommitAt: "2026-12-17T09:58:32Z"
lastReleaseAt: "2018-08-07T18:17:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 42
maintainers: ["GermanBluefox", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ac2da2cd1e1cba4d6e7666a0edf9d4967e144ce023c1705d5ce5a0faaae5dd7/ioBroker/ioBroker.admin"
---

# ioBroker.admin

User interface for configuration and administration of ioBroker.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## JSON config schema

The JSON config schema description can be found at [JSON config schema](https://github.com/ioBroker/ioBroker.admin/blob/HEAD/packages/jsonConfig/README.md).

## Using common.localLink

-   `%ip%` - ioBroker ip address (address of the admin)
-   `%secure%` or `%protocol%` - read from `native.secure` the value and use http or https
-   `%web_protocol%` - looking for the first instance of web (e.g., `web.0`) and get `native.secure` from `system.adapter.web.0`
-   `%instance%` - instance of the adapter
-   `%someField%` - get someField from `native` of this adapter instance
-   `%web.0_bind%` - get `native.bind` from `system.adapter.web.0`
-   `%native_someField%` - get someField from `native` of this adapter instance
