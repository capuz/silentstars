---
repo: "keycloakify/oidc-spa"
name: "oidc-spa"
description: "OpenID Connect solution for browser-centric web apps."
readmeQualityOk: true
url: "https://github.com/keycloakify/oidc-spa"
homepage: "https://www.oidc-spa.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["keycloak", "oidc", "oidc-client", "typescript"]
stars: 320
forks: 30
openIssues: 12
closedIssues: 93
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2023-10-21T13:32:35Z"
lastCommitAt: "2026-12-16T01:24:32Z"
lastReleaseAt: "2023-11-19T16:44:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 38
maintainers: ["garronej", "pnzrr", "imeerkhurram"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/708084394/1aba3837-7668-4543-a41c-cf339c94f373"
discussionCount: 5
---

We're here to help!<br/>
  -

oidc-spa is an OpenID Connect client built for browser-first apps.  
It wraps the full Authorization Code + PKCE flow in a high-level API so you can ship secure app auth without stitching together multiple SDKs and ad-hoc glue.

-   🔒 Security-first defaults: in-memory tokens, strict redirect handling, and opt-in defenses like [DPoP](https://docs.oidc-spa.dev/v/v10/security-features/dpop)
    and [token substitution](https://docs.oidc-spa.dev/docs/v9/security-features/token-substitution) to reduce token exposure risk.
-   🧭 Battle-tested auth UX: token renewal, idle timeout, auto login/logout, multi-tab session sync, and reliable session restore on reload.
-   🧩 Full-stack ready: [backend token validation utilities](https://docs.oidc-spa.dev/v/v10/integration-guides/backend-token-validation) and [first-class TanStack Start integration](https://docs.oidc-spa.dev/v/v10/integration-guides/tanstack-router-start/tanstack-start) in the same library.
-   🧰 Provider-aware: handles real-world quirks across Keycloak, Entra ID, Auth0, Google, and more.
