---
repo: "simphotonics/merging_builder"
name: "merging_builder"
description: "A collection of Dart merging builders/generators and group capture builders/generators."
readmeQualityOk: true
url: "https://github.com/simphotonics/merging_builder"
homepage: "https://pub.dev/packages/merging_builder"
language: "Dart"
languages: ["Dart"]
languagePcts: [97]
topics: ["dart", "builder", "build-tool", "source-code-generator", "generator", "merging", "output", "synthetic"]
stars: 8
forks: 9
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-05-20T10:07:45Z"
lastCommitAt: "2026-12-11T19:58:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 85
maintainers: ["simphotonics"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8eca24dc883a951402042e0bfa735756934adf5c7db847583cf6e96392fde64/simphotonics/merging_builder"
---

# Merging Builder

## Introduction

Source code generation has become an important software development tool
when building and maintaining a large number of data models,
data access object, widgets, etc. The premise of *source code generation*
is that we can specify few details and flesh out the rest of the classes,
and methods during the build process.

The library [`merging_builder`][merging_builder]
includes the following builder classes:

* Merging builders read *several input files* and write
merged output to *one output file* to a custom location: <br/>
`lib/src/input/*.yaml -> lib/src/output/merged_output.dart`

* Group capture builders read input files and
write output files to a custom location: <br/>
`lib/src/input/{{}}.yaml -> lib/src/output/{{}}.dart`

## Usage

Following the example of [`source_gen`][source_gen], it is common practice to
separate *builders* and *generators* from the code using those builders.
In the [example] project provided, the package defining a custom
builder is called `researcher_builder` and the package using this
builder is called `researcher`.

To set up a build system the following steps are required:
