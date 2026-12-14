---
repo: "landrix/libphonenumber-pascal"
name: "libphonenumber-pascal"
description: "Pure Object Pascal port of Google's libphonenumber for Delphi and FreePascal: parse, validate, format and find phone numbers, with the upstream metadata compiled in."
readmeQualityOk: true
url: "https://github.com/landrix/libphonenumber-pascal"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [91]
topics: ["delphi", "e164", "freepascal", "libphonenumber", "object-pascal", "pascal", "phone-number", "phone-number-validation", "phonenumber"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-10-19T12:21:21Z"
lastCommitAt: "2026-12-14T09:52:42Z"
lastReleaseAt: "2026-12-14T08:46:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 85
undervaluedScore: 40
maintainers: ["landrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca82bbc4ff8bbc00cb720aefdb62ce85b4803ed01bc13a2600a5669e25991d61/landrix/libphonenumber-pascal"
fundingLinks: ["GITHUB:https://github.com/landrix"]
---

# libphonenumber-pascal

A pure Object Pascal port of Google's
[libphonenumber](https://github.com/google/libphonenumber): parse, validate,
classify and format international phone numbers, format them as the user
types, and find them in free text.

- **Delphi and FreePascal** from the same source. No DLL, no .NET, no external
  runtime - the upstream metadata is compiled into the units.
- **A literal port** of the Java reference implementation. Method by method,
  the code follows `PhoneNumberUtil.java` and its companions, so upstream
  documentation and upstream behaviour apply.
- **Metadata generated from upstream**: the tables under `src/` are produced
  from the upstream XML resources by a generator that ports upstream's own
  `BuildMetadataFromXml.java`. A metadata update is a regeneration, not a hand
  edit.
