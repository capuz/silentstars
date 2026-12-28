---
repo: "guerilla-di/sequencer"
name: "sequencer"
description: "Slice and dice image sequences like there's no tomorrow"
readmeQualityOk: true
url: "https://github.com/guerilla-di/sequencer"
homepage: "http://guerilla-di.org/sequencer"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2010-02-13T22:27:22Z"
lastCommitAt: "2026-12-28T12:16:15Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 53
maintainers: ["julik"]
openGraphImageUrl: "https://opengraph.githubassets.com/e76e46191532209c84ee5a1fd0a0f8b292ae4b36b1e42e0987ddca4922424a25/guerilla-di/sequencer"
---

Sequencer is the swiss army knife of image sequence management for Ruby. It helps with things like

* Collapsing multibillion-files directory listings to sequence lists with sane names and sane string representations
* Detecting gaps in image sequences
* Renaming sequences for filename uniformity, number uniformity and so on
* Managing image sequences as whole units for media management

## Usage

From the terminal - go to a directory, and then:

     $rseqls
     
        Fussball_Shot[1..1, 3..3].sni
        FinalLichtUitValSec_Shot1.[1..128].jpg
        Fussball_Shot3_v02.sni
        FinalLichtUitValSec_Shot1.0001.ifl
        FinalLichtUitValSec.0001.ifl
        FinalLichtUitValSec.[1..185].jpg

You also have `rseqpad` and `rseqrename` :-)

From Ruby code, when dealing with a single file

    require "sequencer"
    s = Sequencer.from_single_file("/RAID/Film/CONFORM.092183.dpx")
    s.file_count #=> 3201
    s.gaps? #=> true
    s.missing_frames #=> 15, somebody was careless
    s.pattern #=> "CONFORM.%06d.dpx", usable with printf right away

and when dealing with an `Enumerable` of filenames (not necessarily from a file system):
