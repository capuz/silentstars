---
repo: "moricef/dec406"
name: "dec406"
description: "dec406 — Open-source COSPAS-SARSAT 406 MHz FGB/1G and SGB/2G SDR receiver and decoder. DSSS/OQPSK, real IQ recordings, MEOSAR downlink validation."
readmeQualityOk: true
url: "https://github.com/moricef/dec406"
homepage: "https://radiotelescopelavillette.wordpress.com/decodage-balises-sarsat/"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["406mhz", "airspy", "cospas-sarsat", "dsss", "hamradio", "oqpsk", "plutosdr", "rtlsdr", "sarsat", "sdr"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 4
createdAt: "2025-08-18T01:31:17Z"
lastCommitAt: "2026-12-18T15:02:25Z"
lastReleaseAt: "2026-12-18T15:04:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 75
maintainers: ["moricef", "f6bvp", "fredzo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7debe8b38ff377f6861e5307976b70f0011a2942e1e56715ee66b56bc3493eb0/moricef/dec406"
fundingLinks: ["GITHUB:https://github.com/moricef", "CUSTOM:https://paypal.me/moricef09"]
---

# dec406 — COSPAS-SARSAT 406 MHz Beacon Decoder

Decoder for 1st (FGB) and 2nd (SGB) generation COSPAS-SARSAT emergency
beacons at 406 MHz.

Supports COSPAS-SARSAT 406 MHz FGB/1G and SGB/2G beacon decoding from IQ
recordings and SDR receivers.

**Validated on real signals, not only on synthetic test vectors.** The decoder
has been exercised on direct 406 MHz reception, CNES system/calibration
beacons, and the 1544 MHz MEOSAR downlink. An independent validation at the
F4KLO La Villette radiotelescope decoded real SGB traffic received with an
Airspy at 2.5 Msps and located the Larnaca calibration beacon within a few
metres. Across two F4KLO captures, 23 SGB messages from seven system or
calibration beacons in four countries on four continents were decoded with a
clean BCH result.

[F4KLO field report](https://radiotelescopelavillette.wordpress.com/decodage-balises-sarsat/)
· [Real SGB IQ recordings and SigMF metadata](https://github.com/moricef/dec406/releases/tag/real-sgb-samples-20261026)
· [Validation details](https://github.com/moricef/dec406/blob/HEAD/docs/TESTS_VALIDATION.md)
· [French README](https://github.com/moricef/dec406/blob/HEAD/README_FR.md)
