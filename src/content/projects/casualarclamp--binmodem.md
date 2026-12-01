---
repo: "CasualArclamp/BinModem"
name: "BinModem"
description: "A dial-up softmodem in Rust: V.22bis, V.32, V.42, V.42bis and a V.250 AT interface, with a sound card for a line."
readmeQualityOk: true
url: "https://github.com/CasualArclamp/BinModem"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["bbs", "dial-up", "dsp", "itu-t", "modem", "rust", "softmodem", "v42", "zmodem", "winmodem"]
stars: 52
forks: 9
openIssues: 0
closedIssues: 9
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-09-08T03:19:25Z"
lastCommitAt: "2026-12-01T09:04:31Z"
lastReleaseAt: "2026-09-17T12:27:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 43
maintainers: ["CasualArclamp"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ac705403752d7f12785cfd38362880d2ca0b48fa76bd707f7e02cdb07ffcd6f/CasualArclamp/BinModem"
fundingLinks: ["CUSTOM:https://www.paypal.me/Arclamp"]
---

# BinModem

If this project was worth your time, please consider a [donation via PayPal](https://www.paypal.me/Arclamp).

BinModem is a dial-up softmodem in Rust. Everything that a modem does is code:
the tones, the handshakes, the error control and the compression. The line is
a sound card. There is no DSP chip and no driver blob. It does not depend on
the Windows of one vendor, as a winmodem does.

The code follows the ITU-T Recommendations. The source cites the clause number
for every normative constant. The code follows the RFCs for everything that
the modem carries. There are 2175 tests.

## What it does

BinModem places and answers real calls. Every modulation from Bell 103 to V.90
has connected to real modems and to the servers of providers over a VoIP
trunk.
