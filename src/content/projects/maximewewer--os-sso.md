---
repo: "MaximeWewer/os-sso"
name: "os-sso"
description: "SSO plugin (OIDC/JWT/SAML) & SCIM provisioning for OPNsense"
readmeQualityOk: true
url: "https://github.com/MaximeWewer/os-sso"
language: "PHP"
languages: ["PHP"]
languagePcts: [83]
topics: ["jwt", "oidc", "opnsense", "opnsense-plugin", "saml", "sso", "jwt-authentication", "provisioning", "scim", "opnsense-plugins"]
stars: 19
forks: 5
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 5
recentReleases: 7
createdAt: "2026-06-23T09:20:42Z"
lastCommitAt: "2026-12-30T11:04:55Z"
lastReleaseAt: "2026-12-29T12:35:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 55
maintainers: ["MaximeWewer", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/511972a48a3320ec122f2b01deb2853d0e49048b25fdd9e2cd1cdc5b19d8bfd7/MaximeWewer/os-sso"
---

# os-sso: single sign-on for OPNsense

Sign in to the OPNsense **WebGUI**, **captive portal** and **OpenVPN** with your identity
provider, over **OpenID Connect**, **SAML 2.0** or **JWT forward-auth**. Your IdP keeps the
passwords, MFA and passkeys. Its groups become OPNsense groups.

The local password keeps working, so you can still get in when the IdP is down.

## Install

Needs **OPNsense 25.7 or newer**. On 26.7, [update the firewall
first](https://github.com/MaximeWewer/os-sso/blob/HEAD/docs/install.md#from-a-release).

Download the package from [Releases](https://github.com/MaximeWewer/os-sso/blob/HEAD/../../releases), install it, then reload the WebGUI:

```sh
pkg config ABI                          # FreeBSD:14:amd64 or FreeBSD:15:amd64
pkg add os-sso-devel-*-FreeBSD-14.pkg   # the matching file from the Releases page
```

## Connect your identity provider

1. Register the firewall at your IdP and add a server in **System ▸ Access ▸ Servers**. Follow
   the page for your provider:
