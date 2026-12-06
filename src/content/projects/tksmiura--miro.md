---
repo: "tksmiura/miro"
name: "miro"
description: "View markdown on console using ANSI escape code"
readmeQualityOk: true
url: "https://github.com/tksmiura/miro"
language: "Perl"
languages: ["Perl"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2019-10-12T11:18:36Z"
lastCommitAt: "2026-12-06T12:27:28Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 36
maintainers: ["tksmiura"]
openGraphImageUrl: "https://opengraph.githubassets.com/11f36c1b448542ffed23d1feb25d097104ae07c465037777b3ffe4aa10114ded/tksmiura/miro"
---

# miro

   View markdown on console using ANSI escape code

## install

   ```
   cpan install Text::VisualWidth::PP
   ```

   Copy **miro** to directory thought path.

   If you need code syntax high light, Install source-highlight.
   like this.

   ```
   # apt install source-highlight
   ```

   If you need sixel or iTrem2 image protocol

   ```
   # apt install libsixel-bin
   # apt install imgcat
   ```

## usage

   ```
   $ miro <markdown file>
   ```

   using with less

   ```
   $ miro -l <markdown file> | less -R
   ```

## options

 * -l, -less: for less mode( like `miro -l | less` )
 * -p, -present: presentation mode(page by H1,H2)
 * -s, -slide: slide mode (for marp and so on)(page by  <HR>)
 * -g, -graphic_sixel: use graphic to sixel
 * -i, -iterm2: use graphic to itram2

## samples
