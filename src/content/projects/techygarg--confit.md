---
repo: "techygarg/ConfIT"
name: "ConfIT"
description: "ConfIT is a .NET library for declarative API integration testing. Define tests in JSON or YAML — no boilerplate for the common case. ConfIT handles request execution, mock setup, response matching, variable extraction, and test filtering; you write the test definitions."
readmeQualityOk: true
url: "https://github.com/techygarg/ConfIT"
homepage: "https://techygarg.github.io/ConfIT/"
language: "C#"
languages: ["C#"]
languagePcts: [74]
topics: ["dotnet-core", "integration-testing", "component-testing", "dsl", "json-test", "configurable-test", "api-test-automation", "api-test-suite", "api-testing-framework", "configuration-as-code"]
stars: 26
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-03-02T14:12:42Z"
lastCommitAt: "2026-12-18T05:47:13Z"
lastReleaseAt: "2026-09-02T16:38:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 64
maintainers: ["techygarg", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/47a4dec2a03570c8dc7446293d57f05002b6f85927c5c77493faae589783c6d1/techygarg/ConfIT"
discussionCount: 0
---

# ConfIT

ConfIT is a .NET library for declarative API integration testing. Define tests in JSON or YAML — no boilerplate for the common case. ConfIT handles request execution, mock setup, response matching, variable extraction, and test filtering; you write the test definitions.

It works at two levels: **component tests** (service runs in-process, external dependencies mocked via WireMock) and **integration tests** (full environment, real services). Both levels use the same DSL and the same xUnit setup pattern.

📖 [ConfIT — A Declarative Way to Define Your Integration Tests](https://www.linkedin.com/pulse/confit-declarative-way-define-your-integration-tests-rahul-garg/) — background and motivation from the author.

---

## Why ConfIT

Component and integration tests share a large common surface — how tests are defined, how requests are built, how responses are matched. ConfIT abstracts that surface so you write it once.
