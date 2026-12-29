---
repo: "xaelsouth/rtl-wmbus"
name: "rtl-wmbus"
description: "Software defined receiver for wireless M-Bus with RTL-SDR"
readmeQualityOk: true
url: "https://github.com/xaelsouth/rtl-wmbus"
language: "C"
languages: ["C"]
languagePcts: [92]
topics: ["rtl-sdr", "software-defined-radio", "sdr", "mbus", "wireless-mbus", "wmbus"]
stars: 288
forks: 61
openIssues: 8
closedIssues: 35
watchers: 21
contributors: 7
recentReleases: 0
createdAt: "2017-04-04T20:25:25Z"
lastCommitAt: "2026-12-29T04:18:37Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 37
maintainers: ["xaelsouth", "vefose", "kayaal34"]
openGraphImageUrl: "https://opengraph.githubassets.com/87cfcc21e007d61d37e7021ad02ad55bce99da0cf86082af3021df1c7557e225/xaelsouth/rtl-wmbus"
---

# rtl-wmbus: software defined receiver for Wireless-M-Bus with RTL-SDR

rtl-wmbus is a software defined receiver for Wireless-M-Bus. It is written in plain C and uses RTL-SDR (<https://github.com/osmocom/rtl-sdr>) to interface with RTL2832-based hardware.

It can also use LimeSDR or other SDR receiver as backend through rx_sdr (see <https://github.com/rxseger/rx_tools>), which in turn is using SoapySDR to interface with underlying hardware in a vendor-neutral way.

Wireless-M-Bus is the wireless version of M-Bus ("Meter-Bus", <http://www.m-bus.com>), which is an European standard for remote reading of smart meters.

The primary purpose of rtl-wmbus is experimenting with digital signal processing and software radio. rtl-wmbus can be used on resource constrained devices such Raspberry Pi Zero or Raspberry PI B+ overclocked to 1GHz. Any Android based tablet will do the same too.

rtl-wmbus provides:

* filtering
* FSK demodulation
* dc offset removing
* clock recovering
* mode T1 and mode C1 packet decoding
* mode S1 packet decoding
* mode N (169 MHz) packet decoding, channels a to f

rtl-wmbus requires:
