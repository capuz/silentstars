---
repo: "python-scsi/python-scsi"
name: "python-scsi"
description: "Python classes to access SG_IO scsi devices"
readmeQualityOk: true
url: "https://github.com/python-scsi/python-scsi"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 55
forks: 27
openIssues: 1
closedIssues: 31
watchers: 9
contributors: 9
recentReleases: 0
createdAt: "2014-09-14T15:08:02Z"
lastCommitAt: "2026-12-26T10:27:47Z"
lastReleaseAt: "2021-12-15T13:00:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 32
maintainers: ["rosjat", "mergify[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bd93b792f4bd76ee53566592c5fd7a5264703addb0cb94633f2c91b7afaf214/python-scsi/python-scsi"
---

# python-scsi

python-scsi is a SCSI initiator for Python. It builds CDBs, sends them to a
device, and parses the DATA-IN buffer back into plain dictionaries. Devices are
reachable over two transports:

* **SGIO** — `/dev/sg*` via `ioctl(SG_IO)`, needs
  [cython-sgio](https://github.com/python-scsi/cython-sgio)
* **iSCSI** — `iscsi://<server>/<iqn>/<lun>`, needs
  [cython-iscsi](https://github.com/python-scsi/cython-iscsi)

Both CDBs and DATA-IN/OUT buffers can be marshalled and unmarshalled without a
device present, which is how the test suite runs.

## Installing

    $ pip install pyscsi[sgio,iscsi]

The transports are optional extras; omit them to install the library alone. A
missing extra surfaces when you open a device, not at import.

Python 3.11 or newer is required.

## Documentation

* [DEVELOPMENT.md](https://github.com/python-scsi/python-scsi/blob/HEAD/DEVELOPMENT.md) — running the tests, the type checker, the
  development container, and verifying against real or emulated hardware
* [README-v2.md](https://github.com/python-scsi/python-scsi/blob/HEAD/README-v2.md) — the README for the 2.x versions
