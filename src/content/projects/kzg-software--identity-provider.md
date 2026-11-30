---
repo: "kzg-software/identity-provider"
name: "identity-provider"
description: "Zentrales Authentifizierungs- und SSO-System"
readmeQualityOk: true
url: "https://github.com/kzg-software/identity-provider"
language: "PHP"
languages: ["PHP", "Blade"]
languagePcts: [70, 28]
topics: ["sso", "php", "laravel", "authentik-alternative", "authelia-alternative", "authentication", "cloudflare-access-alternative", "docker-compose", "free", "homelab"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-01T16:36:37Z"
lastCommitAt: "2026-11-30T14:14:03Z"
lastReleaseAt: "2026-09-02T14:33:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 55
maintainers: ["HydrAPI", "cberthun"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1353796412/d5b7cebf-8808-438b-82c7-4a1d1f616353"
---

# Identity Provider

Eine zentrale Anmeldung für die Anwendungen im eigenen Haus. Benutzer melden
sich einmal an, mit Passwort, Passkey oder automatisch über Windows, und kommen
danach ohne weitere Anmeldung in Git, Wiki, Helpdesk und alles andere, was
OpenID Connect oder SAML spricht.

Die Konten kommen aus dem Active Directory, aus LDAP oder werden lokal angelegt.
Das System läuft als einzelner Docker-Container und bringt alles mit, was es
braucht. Kein Node, kein Build-Schritt, keine externen CDNs.

## Inhalt

- [Was es kann](#was-es-kann)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Demo ausprobieren](#demo-ausprobieren)
- [Anwendungen anbinden](#anwendungen-anbinden)
- [Active Directory und Windows-Anmeldung](#active-directory-und-windows-anmeldung)
- [Betrieb](#betrieb)
- [Weitere Dokumentation](#weitere-dokumentation)

## Was es kann

**Anmeldung**
