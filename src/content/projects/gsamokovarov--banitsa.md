---
repo: "gsamokovarov/banitsa"
name: "banitsa"
description: "Website for the Ruby Banitsa meetup."
readmeQualityOk: true
url: "https://github.com/gsamokovarov/banitsa"
homepage: "http://rubybanitsa.com"
language: "HTML"
languages: ["HTML", "Ruby"]
languagePcts: [41, 40]
topics: ["ruby", "banitsa"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 3
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2017-02-26T21:16:03Z"
lastCommitAt: "2026-12-16T09:08:10Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 84
undervaluedScore: 65
maintainers: ["gsamokovarov"]
openGraphImageUrl: "https://opengraph.githubassets.com/91ee3b4efcd08af23658635a85b4f0e436fab1f37d460fa8239e2a5f751b7d23/gsamokovarov/banitsa"
---

**Ruby Banitsa** is a meetup in Sofia, Bulgaria. We get together in a casual
setting, we munch a bit of fresh [banitsa] and talk about all those rubies.

Check our [website] for details about past and upcoming events.

## Development

Before running Ruby Banitsa on your local macOS machine, you need the following software:

### Ready...

- Ruby 4.0.10
- libvps
- SQLite3
- hivemind

Install Ruby 4.0.10 with `rbenv`, `chruby` or `asdf`. Use [Homebrew](https://brew.sh) for everything else:

```
brew install vips hivemind
```

With the dependencies installed, setup the project itself with `bin/setup`.

### Steady...

Clone the repo.

```sh
git clone git@github.com:gsamokovarov/rubybanitsa.com.git
```

Setup project environment.

```sh
bin/setup
```

After installing the dependencies, setup admin usage credentials by exporting:

```sh
export ADMIN_NAME=admin
export ADMIN_PASSWORD=admin
```

### Go!

Having the required software and **env**ironment setup run the development server with `hivemind`.

[logo]: https://raw.githubusercontent.com/gsamokovarov/rubybanitsa.com/master/app/assets/images/logo.svg
[banitsa]: https://en.wikipedia.org/wiki/Banitsa
[website]: https://rubybanitsa.com/
