---
repo: "italia/cie-aspnetcore"
name: "cie-aspnetcore"
description: "AspNetCore Remote Authenticator for CIE 3.0"
readmeQualityOk: true
url: "https://github.com/italia/cie-aspnetcore"
homepage: "https://github.com/danielegiallonardo/cie-aspnetcore"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 22
forks: 5
openIssues: 0
closedIssues: 17
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2021-01-20T20:45:24Z"
lastCommitAt: "2026-12-29T13:48:19Z"
lastReleaseAt: "2023-08-22T10:15:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 43
maintainers: ["danielegiallonardo", "DonatelloDonini"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d4a9c0a7fa580db51f2678bb03be54d1216fb7670f06c19885e9606e54f2835/italia/cie-aspnetcore"
---

# AspNetCore Remote Authenticator for CIE3.0
This is a custom implementation of an AspNetCore RemoteAuthenticationHandler for CIE3.0 (a.k.a. the Italian 'Carta d'Identità Elettronica').
Since it's an Italian-only thing, there's no point in struggling with an english README, just italian from now on.

Lo scopo di questo progetto è quello di fornire uno strumento semplice ed immediato per integrare, in una WebApp sviluppata con AspNetCore MVC, i servizi di autenticazione di CIE3.0, automatizzando i flussi di login/logout, la gestione del protocollo SAML, la security e semplificando le attività di sviluppo e markup.

# Integrazione

**Requisiti**: .NET 8, 9, 10 o 11 (`net8.0`, `net9.0`, `net10.0`, `net11.0`), ASP.NET Core. Per le versioni di .NET non più supportate usare la 2.x (vedi [Upgrade](#upgrade-dalla-versione-2x-alla-3x)).

La libreria viene distribuita sotto forma di pacchetto NuGet, installabile tramite il comando

`dotnet add package CIE.AspNetCore.Authentication`

(oppure, da Package Manager Console, `Install-Package CIE.AspNetCore.Authentication`).

A questo punto è sufficiente, all'interno dello `Startup.cs`, aggiungere le seguenti righe:
