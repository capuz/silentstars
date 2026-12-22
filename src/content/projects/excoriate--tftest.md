---
repo: "Excoriate/tftest"
name: "tftest"
description: "Test Terraform modules in Go with reusable Terratest scenarios, plan assertions and lifecycle helpers."
readmeQualityOk: true
url: "https://github.com/Excoriate/tftest"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["go-library", "golang", "infrastructure-as-code", "integration-testing", "terraform", "terraform-modules", "terratest", "testing"]
stars: 5
forks: 2
openIssues: 6
closedIssues: 3
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-03-16T10:14:42Z"
lastCommitAt: "2026-12-22T12:46:47Z"
lastReleaseAt: "2024-04-16T11:57:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 47
maintainers: ["Excoriate"]
openGraphImageUrl: "https://opengraph.githubassets.com/da507b0692934c8168d0f174431897997b7e004d98c1c522762a0761500e28ff/Excoriate/tftest"
---

# 

**Will this plan change `random_id.this`?** TFTest lets you ask that question
in a Go test. It wraps [Terratest](https://terratest.gruntwork.io/) so you
can check a plan without writing a plan parser.

- [Check inputs](#check-a-variable-without-running-terraform) without running Terraform.
- [Check a real plan](#check-a-real-plan) with `just example`. It never applies the plan.
- [Test the lifecycle](https://github.com/Excoriate/tftest/blob/HEAD/test/examples/simple/basic_options_test.go) with
  `TestLifecycle`. This test **applies and destroys** resources.

This is a pre-1.0 Go library. [Fixture-free validation](https://github.com/Excoriate/tftest/issues/44)
is a design proposal, not a shipped feature. Follow the [project board](https://github.com/users/Excoriate/projects/7)
for progress.

## Add TFTest to a Go module

For the [published release](https://github.com/Excoriate/tftest/releases/tag/v0.0.17),
run this in your own Go module:

```bash
go get github.com/Excoriate/tftest/pkg/scenario@v0.0.17
```

That release predates the Terratest v2 migration. To try the current code
without changing an existing project, use the temporary module below.
