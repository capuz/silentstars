---
repo: "polhem-dev/polhem-oauth2"
name: "polhem-oauth2"
description: "A lightweight OAuth2 authentication library for .NET, supporting Google, Facebook, LINE, Microsoft Entra ID, Auth0 and Okta."
readmeQualityOk: true
url: "https://github.com/polhem-dev/polhem-oauth2"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 22
forks: 2
openIssues: 7
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-09-12T18:30:43Z"
lastCommitAt: "2026-12-22T12:56:18Z"
lastReleaseAt: "2026-12-13T13:00:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 91
undervaluedScore: 47
maintainers: ["jeff377"]
openGraphImageUrl: "https://opengraph.githubassets.com/69cc29dba0057f37d95ec544415bb1967912dda0bafd922b19391fb93155dcd5/polhem-dev/polhem-oauth2"
---

# Polhem.OAuth2

**English** | [繁體中文](https://github.com/polhem-dev/polhem-oauth2/blob/main/README.zh-TW.md)

Lightweight sign-in for .NET with OAuth2 and OpenID Connect (OIDC). Desktop and console applications sign in through the system
browser with a loopback redirect and PKCE, directly or through their own back end, on Windows, macOS and Linux. .NET MAUI applications on Android, iOS and Mac
Catalyst sign in through `WebAuthenticator`, directly or through their own back end. .NET applications on WebAssembly in the
browser, such as Avalonia.Browser and Blazor WebAssembly, sign in through a popup. ASP.NET Core and ASP.NET (System.Web)
applications use the authorization code flow with PKCE, and keep each sign-in in a protected cookie.

## Supported accounts

Every account signs in with the OAuth2 authorization code flow, except Google in the browser, which gets an access token with the implicit grant. "OAuth2 + OIDC" means the account also returns an
OIDC ID token, which the library checks or reads the user from; "OAuth2" means the user comes from the provider's own API.
