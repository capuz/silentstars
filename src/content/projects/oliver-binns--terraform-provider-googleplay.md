---
repo: "Oliver-Binns/terraform-provider-googleplay"
name: "terraform-provider-googleplay"
description: "Terraform provider for managing resources in Google Play Console."
readmeQualityOk: true
url: "https://github.com/Oliver-Binns/terraform-provider-googleplay"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-03-04T17:19:38Z"
lastCommitAt: "2026-12-29T10:28:39Z"
lastReleaseAt: "2025-11-25T17:01:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 63
maintainers: ["dependabot[bot]", "Oliver-Binns", "plneple"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b62f33dbad2c8fc4fb7516e0403bf7124314a2954f2f45be7fea5d60d95e9c0/Oliver-Binns/terraform-provider-googleplay"
---

# Terraform Provider for Google Play Console

This repository is a [Terraform](https://www.terraform.io) provider for managing resources in the [Google Play Console](https://developers.google.com/android-publisher/api-ref/rest).

This project is [available on the Terraform Registry](https://registry.terraform.io/providers/Oliver-Binns/googleplay/latest).

## Usage

### Provider

Start by declaring a Google Play provider.

This should contain:

- Your Google Play developer ID, this is a 19-digit number that can be found in the Google Play Console.
- Authentication credentials for the Google Play Developer API. You can provide these either as a base64 encoded string representation of your Google Service Account JSON file, or by setting the `GOOGLE_APPLICATION_CREDENTIALS` environment variable. Refer to the [Google Developer documentation](https://developers.google.com/android-publisher/getting_started/?hl=en) for more details.

```hcl
provider "googleplay" {
  service_account_json_base64 = filebase64(pathexpand("~/service-account.json"))
  developer_id                = "5166846112789481453"
}
```
