---
repo: "cleura/docs"
name: "docs"
description: "Here’s where the content of the Cleura Cloud documentation web site lives. It is the authoritative source for technical information about Cleura Cloud."
readmeQualityOk: true
url: "https://github.com/cleura/docs"
homepage: "https://docs.cleura.cloud"
language: "Python"
languages: ["Python"]
languagePcts: [74]
stars: 9
forks: 24
openIssues: 2
closedIssues: 11
watchers: 6
contributors: 12
recentReleases: 0
createdAt: "2022-02-16T09:36:45Z"
lastCommitAt: "2026-12-07T09:11:53Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 91
undervaluedScore: 84
maintainers: ["fghaas", "colder-is-better", "Colsson-tech"]
openGraphImageUrl: "https://opengraph.githubassets.com/151c2ab4289bc02a2ebc7170d382cf14699ed5d66cc63def83a17bf9a26b55df/cleura/docs"
---

# Cleura Docs

Here's where the content of the <https://docs.cleura.cloud> documentation web site lives.
It is the authoritative source for technical information about Cleura Cloud.

This documentation is licensed under [the CC BY-SA 4.0 license](https://github.com/cleura/docs/blob/HEAD/LICENSE.txt).

If you'd like to add some documentation or fix an issue, please take a look at the [Contribution Guide](https://docs.cleura.cloud/contrib/)!

## Updating generated content

Some documentation pages include content generated from external sources.
To update such pages, use `tox -e update` with the path to the file.

For example, to update the LLM reference table:

```bash
tox -e update -- docs/reference/services/ai/llms.md
```

Run `tox -e update -- --help` to see all supported file paths.
