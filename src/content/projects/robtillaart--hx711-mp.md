---
repo: "RobTillaart/HX711_MP"
name: "HX711_MP"
description: "Arduino library for HX711 24 bit ADC used for load cells with multipoint calibration (MP)."
readmeQualityOk: true
url: "https://github.com/RobTillaart/HX711_MP"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 27
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2023-03-10T09:13:14Z"
lastCommitAt: "2026-12-08T13:47:05Z"
lastReleaseAt: "2026-10-29T16:32:02Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 75
undervaluedScore: 35
maintainers: ["RobTillaart"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3890b9e57dbc720b5129e91f6b53ed1619353b5b2ff21fe1712a954d30b7093/RobTillaart/HX711_MP"
fundingLinks: ["GITHUB:https://github.com/RobTillaart", "CUSTOM:https://www.paypal.me/robtillaart"]
---

# HX711_MP

Arduino library for HX711 24 bit ADC used for load cells. 
Has a multipoint calibration (MP) to compensate for non-linear sensor readings.

## Description

**Experimental**

This https://github.com/RobTillaart/HX711_MP library is derived from https://github.com/RobTillaart/HX711
version 0.3.5. Although related and partly similar interface there are not compatible.

Currently HX711_MP is experimental and need to be tested more. 
Good news is that it is based upon tested code, so no big problems are expected.

The original HX711 library uses a linear relation between raw measurements and weights.
This improved library uses multi point calibration - up to 10 points for now.
This allows to compensate for non-linearities in the readings of the sensor.
Between these calibration points interpolation is still linear.

**WARNING: An important difference is that HX711_MP (version now) does not 
interpolate beyond the calibration data points.**

If problems occur or there are questions, please open an issue at GitHub.

Feedback as always is welcome.
