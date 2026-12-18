---
repo: "newrelic/newrelic-telemetry-sdk-python"
name: "newrelic-telemetry-sdk-python"
description: "A python library to send data to New Relic!"
readmeQualityOk: true
url: "https://github.com/newrelic/newrelic-telemetry-sdk-python"
homepage: "https://newrelic.github.io/newrelic-telemetry-sdk-python/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "newrelic", "telemetry", "monitoring"]
stars: 42
forks: 29
openIssues: 5
closedIssues: 19
watchers: 15
contributors: 34
recentReleases: 0
createdAt: "2019-04-16T17:32:27Z"
lastCommitAt: "2026-12-18T22:22:02Z"
lastReleaseAt: "2020-07-14T14:48:40Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 69
undervaluedScore: 37
maintainers: ["TimPansino", "lrafeei", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdc003cd0a62fdedb5e449e9830aa5cb52e896916bc4b7f92f04d71080eea6a8/newrelic/newrelic-telemetry-sdk-python"
---

# New Relic Telemetry SDK

[newrelic-telemetry-sdk-python](https://docs.newrelic.com/docs/data-ingest-apis/get-data-new-relic/new-relic-sdks/telemetry-sdks-send-custom-telemetry-data-new-relic) provides a Python library for sending data into [New Relic](https://newrelic.com) using the Python [urllib3](https://urllib3.readthedocs.io) library.

See dimensional [metrics](https://docs.newrelic.com/docs/data-ingest-apis/get-data-new-relic/metric-api/introduction-metric-api#find-data),
[events](https://docs.newrelic.com/docs/insights/insights-data-sources/custom-data/introduction-event-api#find-data),
[logs](https://docs.newrelic.com/docs/logs/log-management/ui-data/explore-your-data-log-analytics), and
[spans/traces](https://docs.newrelic.com/docs/understand-dependencies/distributed-tracing/trace-api/introduction-trace-api#view-data)
in New Relic, without having to use an agent!

## Installing newrelic_telemetry_sdk

To start, the `newrelic-telemetry-sdk` package must be installed. To install through pip:

``` bash
pip install newrelic-telemetry-sdk
```

If that fails, download the library from its GitHub page and install it using:

``` bash
python setup.py install
```
