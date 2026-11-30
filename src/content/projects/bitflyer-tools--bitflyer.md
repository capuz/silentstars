---
repo: "bitflyer-tools/bitflyer"
name: "bitflyer"
description: ":zap: bitFlyer API wrapper for Ruby"
readmeQualityOk: true
url: "https://github.com/bitflyer-tools/bitflyer"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["bitflyer", "ruby", "bitcoin", "api-wrapper", "etherium", "bitcoin-cash"]
stars: 31
forks: 23
openIssues: 11
closedIssues: 149
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2017-07-25T09:16:06Z"
lastCommitAt: "2026-11-30T14:14:19Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 66
maintainers: ["unhappychoice", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1d1c7ccf53190aaa96c24dac75b160fdc53d7d0484a1b97a544b7235394407c/bitflyer-tools/bitflyer"
---

# bitflyer

bitflyer is a wrapper interface of [Bitflyer lightning API](https://lightning.bitflyer.jp/docs)  

## Installation

Requires Ruby 3.3 or later.

```sh
gem install bitflyer
```

## Quick start

After installing the gem, run this command to print the public BTC/JPY order book snapshot. The public client works without API credentials.

```sh
ruby -r bitflyer -e 'p Bitflyer.http_public_client.board(product_code: "BTC_JPY")'
```

Or run `bitflyer-console` to open an IRB session with `public_client` already set up. Set
`BITFLYER_API_KEY` and `BITFLYER_API_SECRET` beforehand to also get a `private_client`:

```sh
bitflyer-console
irb(main):001> public_client.board(product_code: "BTC_JPY")
```

See the [getting started guide](https://github.com/bitflyer-tools/bitflyer/blob/HEAD/docs/getting-started.md) for a script that lists markets and fetches an order book.
