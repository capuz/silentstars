---
repo: "tahacodes/terraform-provider-stalwart"
name: "terraform-provider-stalwart"
description: "Terraform provider for Stalwart (stalw.art)"
readmeQualityOk: true
url: "https://github.com/tahacodes/terraform-provider-stalwart"
homepage: "https://registry.terraform.io/providers/tahacodes/stalwart/latest/docs"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 6
forks: 2
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T16:16:56Z"
lastCommitAt: "2026-12-18T22:02:34Z"
lastReleaseAt: "2026-09-12T11:42:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 20
maintainers: ["tahacodes", "bmanojlovic"]
openGraphImageUrl: "https://opengraph.githubassets.com/3243a9c9ba80792bf5044a2225df270886021b3c6d1454f6c7bda2858de61d71/tahacodes/terraform-provider-stalwart"
---

# Terraform Provider for Stalwart

Manages a [Stalwart](https://stalw.art) mail and collaboration server through its JMAP management API.

## Compatibility

The provider and Stalwart have independent release numbers. Each provider build uses one server schema. Check the table before upgrading either component.

| Provider | Stalwart schema | Acceptance test targets | Availability |
| --- | --- | --- | --- |
| [v0.2.4](https://github.com/tahacodes/terraform-provider-stalwart/releases/tag/v0.2.4) | v0.16.17 | v0.16.17 | Published. Pin `~> 0.2.4` for the 0.16 line. |
| `main` | v1.2.3 | v1.0.3 and the schema version | Development build for Stalwart 1.x |

Test targets show which server versions CI exercises. See the [test runs](https://github.com/tahacodes/terraform-provider-stalwart/actions/workflows/test.yml) for results. Coverage is limited to the tested operations. Even patch releases can change validation rules, as happened with [account locales](https://github.com/tahacodes/terraform-provider-stalwart/issues/2) in the 0.16 line.
