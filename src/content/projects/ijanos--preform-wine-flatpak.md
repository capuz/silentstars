---
repo: "ijanos/preform-wine-flatpak"
name: "preform-wine-flatpak"
description: "Run Formlabs PreForm Windows version on x86_64 Linux using Wine bundled in a Flatpak. Host Wine is not required."
readmeQualityOk: true
url: "https://github.com/ijanos/preform-wine-flatpak"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [66, 27]
topics: ["flatpak", "formlabs", "preform"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 7
createdAt: "2026-10-17T11:46:52Z"
lastCommitAt: "2026-12-27T15:25:06Z"
lastReleaseAt: "2026-12-23T18:12:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 74
undervaluedScore: 28
maintainers: ["ijanos"]
openGraphImageUrl: "https://opengraph.githubassets.com/54fdd59c8fa8e048bc4c072b0cad9fb61e4c1565f2e82262e2f35cc25d935492/ijanos/preform-wine-flatpak"
---

# PreForm Flatpak (unofficial)

Run Formlabs PreForm on x86_64 Linux. The Flatpak includes Wine.

**Formlabs does not verify, sponsor, or support this unofficial Flatpak.**

I work for Formlabs. This independent personal project has no affiliation with
Formlabs. I used only public tools and no internal Formlabs source code.

## Install

Both installation methods use Flathub for the runtime. Enable it once.

```sh
flatpak remote-add --user --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
```

### Install from the repository (recommended)

Use this method to get updates through Flatpak.

```sh
flatpak remote-add --user --if-not-exists preform https://ijanos.github.io/preform-wine-flatpak/preform.flatpakrepo
flatpak install --user preform com.formlabs.PreForm
```

If you installed a bundle with `--user`, add `--reinstall` to the install
command above to switch to the repository. This uninstalls the app first.

To update, run `flatpak update --user com.formlabs.PreForm`.
