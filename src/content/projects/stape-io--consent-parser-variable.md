---
repo: "stape-io/consent-parser-variable"
name: "consent-parser-variable"
description: "Consent Parser Variable for Google Tag Manager Server Container"
readmeQualityOk: true
url: "https://github.com/stape-io/consent-parser-variable"
homepage: "https://stape.io"
language: "Smarty"
languages: ["Smarty", "JavaScript"]
languagePcts: [78, 22]
topics: ["gtm", "gtm-custom-template", "gtm-server-side", "gtm-template", "stape"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 8
recentReleases: 0
createdAt: "2024-09-06T15:27:20Z"
lastCommitAt: "2026-11-30T19:31:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 36
maintainers: ["giovaniortolani"]
openGraphImageUrl: "https://opengraph.githubassets.com/4eabacc62a5ba5374dc4b40bf83c445a2462c1f4cc8487f614566c3a79ca3246/stape-io/consent-parser-variable"
---

# Consent Parser Variable for Google Tag Manager Server Container

Returns the consent state of a request in the server container. It decodes the Google Consent Mode `gcd` or `gcs` string, or reads the `consent_state` sent by the Data Tag. Decoding runs in the template, with no external requests.

## Consent sources

Pick the source in the **Consent Source** field:

- **Google Consent Mode gcd** (default): reads the `gcd` or `x-ga-gcd` Event Data, or the `gcd` query parameter. Returns the `default` and `update` state of `ad_storage`, `analytics_storage`, `ad_user_data` and `ad_personalization` (`granted`, `denied` or `-` when not set), plus `allow_ad_personalization_signals` (`true`, `false` or `null`) and `global_privacy_control` (`opted-out` or `null`). An invalid `gcd` returns `{"code": 400, "type": "error", "message": "invalid consent mode string"}`, and no `gcd` returns an empty object.
- **Data Tag consent_state**: reads the `consent_state` Event Data sent by the [Data Tag](https://github.com/stape-io/data-tag) with the **Add consent state** option on. Returns an object with each consent type as `granted`, `denied`, or `-` when not set.
