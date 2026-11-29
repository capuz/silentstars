---
repo: "cliffano/pkjutil"
name: "pkjutil"
description: "Package.json utility tool"
readmeQualityOk: true
url: "https://github.com/cliffano/pkjutil"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["cli", "code-management", "nodejs"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2013-07-11T14:04:23Z"
lastCommitAt: "2026-11-29T12:14:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 80
maintainers: ["hakubot0", "cliffano", "pakkunbot"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6301aeb82c7bc94fe70a727b7be7fa734279b5589fdc71b895452b7859ded40/cliffano/pkjutil"
---

# PkjUtil

PkjUtil is a package.json utility tool.

It's a command line tool for the chores around package.json that would otherwise be hand edits or one-off scripts, from bumping the version number before a release to keeping dependencies tidy across many packages. It can:

- **Upgrade versions:** bump the major, minor, or patch version number, and upgrade dependencies to the latest versions in the npm registry, optionally within the same major or minor version, with a dry run to preview the upgrades.
- **Manage dependency versions:** pin dependencies to their installed versions, unpin them back into ranges, give them all the same range style, sync them to the versions in package-lock.json, or remove dependencies without running npm.
- **Tidy up package.json:** sort dependencies and top level fields, normalise repository shorthands, empty fields, and duplicate keywords, set any field, or apply a template file shared across packages.
- **Check package.json in CI:** validate fields and the files they refer to, and check that dependencies are sorted, imported, declared, not duplicated, consistent across packages, under allowed licenses, and supported by the Node.js engine range.
