---
repo: "ail-project/PyAIL"
name: "PyAIL"
description: "Python library using the AIL Rest API"
readmeQualityOk: true
url: "https://github.com/ail-project/PyAIL"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2020-05-27T20:50:56Z"
lastCommitAt: "2026-12-29T17:04:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 41
maintainers: ["Terrtia", "Rafiot"]
openGraphImageUrl: "https://opengraph.githubassets.com/04f037fe244e82d0e5a124d334b9511d9978d5c92fbe4ff3e182fe0a0dde4ad2/ail-project/PyAIL"
---

PyAIL
======

# PyAIL - Python library using the AIL Rest API

PyAIL is a Python library to access [AIL](https://github.com/ail-project/ail-framework) platforms via their REST API.

## Installation

```bash
pip install pyail
```

## Usage

### Creating an AIL client

```python
from pyail import PyAIL

ail_url = 'https://localhost:7000'
ail_key = '<AIL API KEY>'
try:
    pyail = PyAIL(ail_url, ail_key, ssl=False)
except Exception as e:
    print(e)
    sys.exit(0)

pyail.ping()
```

### Proxy authentication

For a reverse proxy using HTTP Basic authentication:

```python
from requests.auth import HTTPBasicAuth

pyail = PyAIL(
    'https://example.org/ail',
    '<AIL API KEY>',
    auth=HTTPBasicAuth('<PROXY USERNAME>', '<PROXY PASSWORD>'),
)
```

### Feeding items to AIL

```python
data = 'my item content'
metadata = {}
source = '<FEEDER NAME>'
source_uuid = '<feeder UUID v4>'

pyail.feed_json_item(data, metadata, source, source_uuid)
```
### Import Crawler capture

```python
pyail.import_crawler_capture(capture={"last_redirected_url": "https://mywebsite.com", "html": "<html><body><h1>HELLO WORLD</h1></body></html>"})
```
