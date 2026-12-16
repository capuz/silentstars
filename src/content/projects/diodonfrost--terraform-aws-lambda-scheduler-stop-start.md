---
repo: "diodonfrost/terraform-aws-lambda-scheduler-stop-start"
name: "terraform-aws-lambda-scheduler-stop-start"
description: "Terraform module that creates a Lambda scheduler to stop and start resources on AWS"
readmeQualityOk: true
url: "https://github.com/diodonfrost/terraform-aws-lambda-scheduler-stop-start"
language: "Python"
languages: ["Python", "HCL"]
languagePcts: [78, 21]
stars: 82
forks: 77
openIssues: 4
closedIssues: 24
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2019-01-30T21:07:19Z"
lastCommitAt: "2026-12-16T16:46:52Z"
lastReleaseAt: "2019-05-09T13:19:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 37
maintainers: ["diodonfrost"]
openGraphImageUrl: "https://opengraph.githubassets.com/d455e3851cfc266c425177a83f19a261b089d44938af338e1ce25a930cef288c/diodonfrost/terraform-aws-lambda-scheduler-stop-start"
---

# terraform-aws-lambda-scheduler-stop-start

Stop and start instance, rds resources and autoscaling groups with lambda function.

**Note:** To deploy multiple schedulers at once, you can use this wrapper module [lambda-multi-schedulers-stop-start](https://registry.terraform.io/modules/diodonfrost/lambda-multi-schedulers-stop-start/aws/latest) which simplifies the management of multiple schedules.

## Terraform versions
For Terraform 0.15 use version v3.* of this module.

If you are using Terraform 0.11 you can use versions v1.*.

## Features

*  Aws lambda runtine Python 3.7
*  ec2 instances scheduling
*  ecs service scheduling
*  rds clusters scheduling
*  rds instances scheduling
*  redshift clusters scheduling
*  documentdb clusters scheduling
*  autoscalings scheduling
*  cloudwatch alarm scheduling
*  Aws CloudWatch logs for lambda
*  Aws Transfer scheduling
