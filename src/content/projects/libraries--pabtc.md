---
repo: "libraries/pabtc"
name: "pabtc"
description: "Pabtc is a project that aims to provide human-friendly interfaces for common btc operations."
readmeQualityOk: true
url: "https://github.com/libraries/pabtc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2023-12-29T13:56:10Z"
lastCommitAt: "2026-12-18T09:55:04Z"
lastReleaseAt: "2026-12-16T06:42:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 60
maintainers: ["mohanson"]
openGraphImageUrl: "https://opengraph.githubassets.com/36db067cf6d0e405ac143e173f320885ca1de30fc3dad8e6b9326a6759cb858b/libraries/pabtc"
---

# Pabtc: Bitcoin Library For Humans

Pabtc is a project that aims to provide human-friendly interfaces for common Bitcoin operations. It's zero-dependency and pure-python, providing a secure and simple way to interact with the Bitcoin network. Whether you're a beginner looking to learn about Bitcoin or an experienced developer seeking a straightforward library, pabtc has got you covered.

## Installation

```sh
$ pip install pabtc
# or
$ git clone https://github.com/libraries/pabtc
$ cd pabtc
$ python -m pip install --editable .
```

## Usage

By default, pabtc is configured on the develop. To switch networks, use `pabtc.config.current = pabtc.config.mainnet`.

**example/address.py**

Calculate the address from a private key.

```sh
$ python example/address.py --net mainnet --prikey 1

# p2pkh       1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH
# p2sh-p2wpkh 3JvL6Ymt8MVWiCNHC7oWU6nLeHNJKLZGLN
# p2wpkh      bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4
# p2tr        bc1pmfr3p9j00pfxjh0zmgp99y8zftmd3s5pmedqhyptwy6lm87hf5sspknck9
```

**example/ledger_os_randomness.py**
