---
repo: "aldas/modbus-tcp-client"
name: "modbus-tcp-client"
description: "PHP client for Modbus TCP and Modbus RTU over TCP (can be used for serial)"
readmeQualityOk: true
url: "https://github.com/aldas/modbus-tcp-client"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["modbus", "modbus-tcp", "php", "modbus-client", "modbus-rtu", "modbus-serial"]
stars: 219
forks: 58
openIssues: 14
closedIssues: 69
watchers: 16
contributors: 8
recentReleases: 0
createdAt: "2016-12-07T21:18:40Z"
lastCommitAt: "2026-12-26T20:36:59Z"
lastReleaseAt: "2019-04-06T16:23:28Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "community_hub"]
healthScore: 93
undervaluedScore: 24
maintainers: ["andreybolonin"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1291781e307fe69e3360a220fdbf4dd4bf1716826f8e17f95e2809f09bee1b9/aldas/modbus-tcp-client"
discussionCount: 25
---

# Modbus TCP and RTU over TCP protocol client

* Modbus TCP/IP specification: http://www.modbus.org/specs.php
* Modbus TCP/IP and RTU simpler description: http://www.simplymodbus.ca/TCP.htm
## Installation

Use [Composer](https://getcomposer.org/) to install this library as dependency.
```bash
composer require aldas/modbus-tcp-client
```

## Supported functions

* FC1 - Read Coils ([ReadCoilsRequest](https://github.com/aldas/modbus-tcp-client/blob/HEAD/src/Packet/ModbusFunction/ReadCoilsRequest.php) / [ReadCoilsResponse](https://github.com/aldas/modbus-tcp-client/blob/HEAD/src/Packet/ModbusFunction/ReadCoilsResponse.php))
* FC2 - Read Input Discretes ([ReadInputDiscretesRequest](https://github.com/aldas/modbus-tcp-client/blob/HEAD/src/Packet/ModbusFunction/ReadInputDiscretesRequest.php) / [ReadInputDiscretesResponse](https://github.com/aldas/modbus-tcp-client/blob/HEAD/src/Packet/ModbusFunction/ReadInputDiscretesResponse.php))
* FC3 - Read Holding Registers ([ReadHoldingRegistersRequest](https://github.com/aldas/modbus-tcp-client/blob/HEAD/src/Packet/ModbusFunction/ReadHoldingRegistersRequest.php) /…
