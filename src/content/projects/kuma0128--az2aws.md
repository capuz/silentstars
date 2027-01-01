---
repo: "kuma0128/az2aws"
name: "az2aws"
description: "Microsoft Entra ID (Azure AD) SSO for the AWS CLI and SDKs with SAML, MFA and named profiles."
readmeQualityOk: true
url: "https://github.com/kuma0128/az2aws"
homepage: "https://www.npmjs.com/package/az2aws"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["authentication", "aws", "azure", "azure-ad", "cli", "entra-id", "mfa", "saml", "sso", "aws-cli"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 64
watchers: 1
contributors: 44
recentReleases: 6
createdAt: "2025-11-06T15:37:56Z"
lastCommitAt: "2026-12-28T19:06:14Z"
lastReleaseAt: "2026-12-28T18:27:25Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 84
maintainers: ["kuma0128", "dependabot[bot]", "az2aws[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1091126745/0ace01d4-c68f-4c63-ac8f-839cc9638774"
discussionCount: 2
promoted: true
postedAt: "2027-01-01T01:54:59.992Z"
---

# az2aws

Sign in to the AWS CLI and SDKs with **Microsoft Entra ID (Azure AD)**.
az2aws opens a browser for SAML single sign-on (SSO) and MFA, then obtains
temporary AWS role credentials. It supports named profiles and automatic refresh.

## Quick start

Use az2aws if you open an **AWS SAML application** in Entra.
If you sign in through an **AWS IAM Identity Center** access portal,
[use the AWS CLI SSO commands](#when-should-i-use-aws-sso-login) instead.

Already have an [aws-azure-login](#migrating-from-aws-azure-login) or
[azaws](#azaws-compatibility) profile? You can usually skip configuration.

You need the AWS CLI, a [supported browser][browsers], your AWS region and
your [tenant ID and App ID URI][tenant].

**1. Install az2aws.** On macOS or Linux with [mise][mise], run the command
below. On Windows, use [npm][npm] or the [Windows archive][windows].

```sh
mise use -g github:kuma0128/az2aws
```
