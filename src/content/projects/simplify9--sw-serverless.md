---
repo: "simplify9/SW-Serverless"
name: "SW-Serverless"
description: ".NET framework for building and running serverless adapters with process isolation over stdin/stdout"
readmeQualityOk: true
url: "https://github.com/simplify9/SW-Serverless"
language: "C#"
languages: ["C#"]
languagePcts: [87]
topics: ["dotnet", "library", "nuget", "open-source", "simplify9"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 14
recentReleases: 4
createdAt: "2020-06-03T08:48:41Z"
lastCommitAt: "2026-12-17T11:25:24Z"
lastReleaseAt: "2026-10-27T09:54:22Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 68
maintainers: ["samerzughul", "mmalkhatib", "AhmadRAbuhussein"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7a7cd78862e4ba1f8122234a3297c829ae18bbbf830216a4f3a87a18bb5278d/simplify9/SW-Serverless"
---

# SW-Serverless

SW-Serverless runs small programs, called **adapters**, as separate child processes of a host
application. The host installs an adapter from cloud storage by its id, starts it, calls its
commands by name, and stops it. Adapters can be written in .NET, Python, JavaScript or TypeScript,
or be any self-contained binary that speaks the protocol. The repository also has the tools to
create, build, test, version and publish adapters: the `sw-serverless` command-line tool and the
library behind it.

## When to use it

Use SW-Serverless when your application needs pieces of code that:

- are added or updated without redeploying the application: publish a new adapter version to
  storage, and the host installs it the next time it is asked for;
- must not take the application down when they fail, leak memory or hang: each adapter is its own
  process, with timeouts, and resident adapters are supervised and restarted;
- are written by other teams or partners, possibly in other languages, against a contract your
  application defines.

Typical examples are integrations with outside systems: one adapter per partner API, file format
or message broker.
