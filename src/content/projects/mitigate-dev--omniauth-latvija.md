---
repo: "mitigate-dev/omniauth-latvija"
name: "omniauth-latvija"
description: "Latvija.lv authentication strategy for OmniAuth"
readmeQualityOk: true
url: "https://github.com/mitigate-dev/omniauth-latvija"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 9
forks: 8
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 8
recentReleases: 1
createdAt: "2012-06-13T10:02:06Z"
lastCommitAt: "2026-12-22T20:22:33Z"
lastReleaseAt: "2026-12-22T20:24:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 49
maintainers: ["ebeigarts"]
openGraphImageUrl: "https://opengraph.githubassets.com/0602a768aee99a49824c924047c99364edc5426a49d6b120ba3f79cbfd705db6/mitigate-dev/omniauth-latvija"
---

# OmniAuth Latvija.lv

> **Autentifikācijas serviss.** Ar autentifikācijas servisa palīdzību iestādes var ērti savos pakalpojumu portālos vai reģistros autentificēt pakalpojuma lietotāju atbilstoši visiem drošības standartiem. Iestādei vairs nav nepieciešams veidot jaunus autentifikācijas mehānismus un juridiski slēgt vienošanos ar katru no autentifikācijas iespējas nodrošinātājiem. Šobrīd pieejamos autentifikācijas līdzekļus var apskatīties portālā [www.latvija.lv](http://www.latvija.lv/) sadaļā „E-pakalpojumi”.
>
> -- [VRAA E-pakalpojumi](http://www.vraa.gov.lv/lv/epakalpojumi/viss/)

Provides the following authentication types:

* E-paraksts
* Swedbank
* SEB banka
* Online bank
* Citadele
* Norvik banka
* PrivatBank
* eID
* Lattelecom Mobile ID

## Installation

```ruby
gem 'omniauth-latvija'
```

## Usage

`OmniAuth::Strategies::Latvija` is simply a Rack middleware. Read the OmniAuth 1.x docs for detailed instructions: https://github.com/intridea/omniauth.

Here's a quick example, adding the middleware to a Rails app in `config/initializers/omniauth.rb`:
