---
repo: "aellwein/cert-manager-webhook-netcup"
name: "cert-manager-webhook-netcup"
description: "cert-manager webhook implementation for use with Netcup provider"
readmeQualityOk: true
url: "https://github.com/aellwein/cert-manager-webhook-netcup"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["cert-manager-webhook", "netcup"]
stars: 51
forks: 13
openIssues: 0
closedIssues: 14
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2022-04-12T17:05:46Z"
lastCommitAt: "2026-12-14T19:56:26Z"
lastReleaseAt: "2023-02-14T13:08:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 56
maintainers: ["aellwein", "lunarys", "b2un0"]
openGraphImageUrl: "https://opengraph.githubassets.com/527b170d10a7868b2fcd589c1b7f8c97733301aac1e0b8cbccdf7536e8174e40/aellwein/cert-manager-webhook-netcup"
---

# cert-manager-webhook-netcup

A [cert-manager](https://cert-manager.io) webhook that solves [ACME DNS-01
challenges](https://cert-manager.io/docs/configuration/acme/dns01/) for domains hosted at
[netcup](https://www.netcup.eu).

## Quick start

1. Create a secret with your netcup credentials in the `cert-manager` namespace:

   ```sh
   kubectl create secret generic netcup-secret -n cert-manager --from-literal=api-key=<api-key>
   ```

   The legacy CCP API also needs `customer-number` and `api-password`. See
   [Getting started](https://github.com/aellwein/cert-manager-webhook-netcup/blob/HEAD/docs/getting-started.md).

2. Install the webhook with Helm:

   ```sh
   helm install webhook-netcup oci://ghcr.io/aellwein/cert-manager-webhook-netcup/cert-manager-webhook-netcup \
     --namespace cert-manager
   ```

3. Configure an `Issuer` or `ClusterIssuer` that uses the `com.netcup.webhook` group and the
   `netcup` solver. See [Getting started](https://github.com/aellwein/cert-manager-webhook-netcup/blob/HEAD/docs/getting-started.md#3-configure-an-issuer).
