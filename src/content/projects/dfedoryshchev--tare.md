---
repo: "dfedoryshchev/tare"
name: "tare"
description: "Deterministic, authorship-blind writing-integrity (de-slop) analyzer for long-form drafts. .NET CLI."
readmeQualityOk: true
url: "https://github.com/dfedoryshchev/tare"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-13T10:55:01Z"
lastCommitAt: "2026-11-28T12:47:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 18
maintainers: ["dfedoryshchev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1268283969/5482d23c-0cf1-454b-ba43-1a49d75f541f"
---

# tare

Output-quality checks for long-form prose. `tare` reads a markdown document and reports
where it makes specific claims without sourcing them, where it restates itself, and where it
leans on stock filler. It scores the document, puts it in a band, and can fail a build on
that band.

It never says "this is AI". It measures substance, not style. Every finding carries a source
span, a stable rule id and a reason a reader can check against the text, so a verdict is
always arguable rather than oracular.

## Who this is for

The same report serves two readers.

- **A person editing a draft.** Run it before publishing and get a `file:line` list of the
  places a reader would ask "says who?".
- **An eval loop grading model output.** `--json` emits a stable report and the process exit
  code is the verdict, so a generated document can be scored without a human in the loop and
  without a second model deciding what "good" means.
