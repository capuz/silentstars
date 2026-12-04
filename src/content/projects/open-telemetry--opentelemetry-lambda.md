---
repo: "open-telemetry/opentelemetry-lambda"
name: "opentelemetry-lambda"
description: "Create your own Lambda Layer in each OTel language using this starter code. Add the Lambda Layer to your Lambda Function to get tracing with OpenTelemetry."
readmeQualityOk: true
url: "https://github.com/open-telemetry/opentelemetry-lambda"
homepage: "https://opentelemetry.io/docs/platforms/faas/"
language: "Go"
languages: ["Go"]
languagePcts: [69]
topics: ["aws-lambda", "opentelemetry"]
stars: 431
forks: 249
openIssues: 39
closedIssues: 281
watchers: 14
contributors: 110
recentReleases: 0
createdAt: "2020-12-07T22:23:09Z"
lastCommitAt: "2026-12-04T04:43:00Z"
lastReleaseAt: "2023-12-07T20:30:56Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "community_hub", "fork_magnet"]
healthScore: 95
undervaluedScore: 41
maintainers: ["renovate[bot]", "thompson-tomo", "wpessers"]
openGraphImageUrl: "https://opengraph.githubassets.com/3995b97e4bb0a422716ace07cd774fffd86f005d6205eda73b669c70dfabcaea/open-telemetry/opentelemetry-lambda"
discussionCount: 36
---

# OpenTelemetry Lambda

## OpenTelemetry Lambda Layers

The OpenTelemetry Lambda Layers provide the OpenTelemetry (OTel) code to export telemetry asynchronously from AWS Lambda functions. It does this by embedding a stripped-down version of [OpenTelemetry Collector Contrib](https://github.com/open-telemetry/opentelemetry-collector-contrib) inside an [AWS Lambda Extension Layer](https://aws.amazon.com/blogs/compute/introducing-aws-lambda-extensions-in-preview/). This allows Lambda functions to use OpenTelemetry to send traces and metrics to any configured backend.

There are 2 types of lambda layers
1. Collector Layer - Embeds a stripped down version of the OpenTelemetry Collector
2. Language Specific Layer - Includes language specific nuances to allow lambda functions to automatically consume context from upstream callers, create spans, and automatically instrument the AWS SDK

These 2 layers are meant to be used in conjunction to instrument your lambda functions. The reason that the collector is not embedded in specific language layers is to give users flexibility
