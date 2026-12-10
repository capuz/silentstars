---
repo: "customerio/customerio-python"
name: "customerio-python"
description: "Official Python Client for the customer.io API"
readmeQualityOk: true
url: "https://github.com/customerio/customerio-python"
homepage: "https://customer.io/docs/api/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "customerio"]
stars: 66
forks: 44
openIssues: 1
closedIssues: 27
watchers: 31
contributors: 32
recentReleases: 0
createdAt: "2012-10-29T21:23:52Z"
lastCommitAt: "2026-12-10T18:43:11Z"
lastReleaseAt: "2023-05-08T21:22:34Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 55
maintainers: ["talon-github-manager[bot]", "github-actions[bot]", "sydneycollins-cio"]
openGraphImageUrl: "https://opengraph.githubassets.com/77db584a669df8201de0094c20875152232b439a3bdb4a07c6e43a5586cb395f/customerio/customerio-python"
---

# Customer.io Python

This module is tested with Python 3.10 through 3.14. If you're new to Customer.io, we recommend that you integrate with our [Data Pipelines Python library](https://github.com/customerio/cdp-analytics-python) instead.

## Installing

```bash
pip install customerio
```

## Usage

```python
from customerio import CustomerIO, Regions

cio = CustomerIO(site_id, api_key, region=Regions.US)
cio.identify(id="5", email="customer@example.com", name="Bob", plan="premium")
cio.track(customer_id="5", name="purchased")
cio.track(customer_id="5", name="purchased", data={"price": 23.45})
```

### Quick start

Create a client with your secret key (`sk_…`). It sends tracking calls to the Track API and transactional messages to the App API, and picks the US or EU region from the key.

```python
import os

from customerio import Client

cio = Client(api_key=os.environ["CIO_API_KEY"])
cio.identify(id="user_123", email="a@example.com")
cio.track(customer_id="user_123", name="order_completed")
cio.send_email(
    {
        "to": "a@example.com",
        "identifiers": {"id": "user_123"},
        "transactional_message_id": 5,
    }
)
```
