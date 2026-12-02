---
repo: "icelord75/openHCOP"
name: "openHCOP"
description: "OPEN Coil-on-plug controller for HONDA Engines"
readmeQualityOk: true
url: "https://github.com/icelord75/openHCOP"
language: "C"
languages: ["C"]
languagePcts: [92]
stars: 14
forks: 4
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2017-08-01T07:27:46Z"
lastCommitAt: "2026-12-02T09:23:05Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 46
maintainers: ["icelord75"]
openGraphImageUrl: "https://opengraph.githubassets.com/342246c84ddbfa22a4fc5986ab2fd643f1adc563f9c8646438ac87fdf2c1e483/icelord75/openHCOP"
---

# openHCOP

Coil-on-plug controller for HONDA H- F- D- B-series OBD1 Engines.

Piggyback ignition controller, for replace distributor internals: igniter unit, ignition coil, distributor cap and coil wires with Coil-on-plug.

Direct connection to CYL angle sensor - Orange(signal) and White(ground) wires (OBD1 distributers),
Solder directly to sensor wires, do not cut and/or twist over wires!

Support positive triggering 3-wire Coil-On-Plugs.

## Proof of work

## Build and flash

Firmware is for ATtiny44 (internal 8 MHz RC oscillator), built with [PlatformIO](https://platformio.org/):

    pio run                 # build
    pio run -t fuses        # write fuses (lfuse 0x52, hfuse 0xDD, efuse 0xFF), once
    pio run -t upload       # flash (USBtiny programmer by default, see platformio.ini)

Without PlatformIO: `cd src && make && make install` (needs avr-gcc and avrdude).

## Schematics and boards

Two board versions, KiCad 9 projects (converted from the original Eagle design):
`schematics/Internal/` and `schematics/Bolt-On/`.
