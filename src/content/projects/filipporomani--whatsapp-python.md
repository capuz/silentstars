---
repo: "filipporomani/whatsapp-python"
name: "whatsapp-python"
description: "Open source Python wrapper for the WhatsApp Cloud API."
readmeQualityOk: true
url: "https://github.com/filipporomani/whatsapp-python"
homepage: "https://pypi.org/project/whatsapp-python/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python-whatsapp", "whatsapp", "whatsapp-api", "whatsapp-python", "python"]
stars: 160
forks: 29
openIssues: 0
closedIssues: 35
watchers: 8
contributors: 25
recentReleases: 0
createdAt: "2023-04-07T20:28:45Z"
lastCommitAt: "2026-12-20T09:40:14Z"
lastReleaseAt: "2023-11-10T10:38:58Z"
status: "thriving"
tags: ["funded"]
healthScore: 93
undervaluedScore: 32
maintainers: ["filipporomani", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/99738bd0ae3c76364a96540d2471f0ba70ab58af1ac601e86fdc821c525ecf4c/filipporomani/whatsapp-python"
fundingLinks: ["GITHUB:https://github.com/filipporomani"]
discussionCount: 12
---

## Installation

```bash
pip install whatsapp-python
```

Optional extras:

- `server`: FastAPI + uvicorn, needed for the webhook server (`pip install "whatsapp-python[server]"`)
- `dotenv`: python-dotenv, for loading `.env` files in the examples (`pip install "whatsapp-python[dotenv]"`)
- `test`: pytest, httpx and the server dependencies (`pip install -e ".[test]"`)
- `lint`: ruff, mypy and type stubs (`pip install -e ".[lint]"`)
- `all`: `server` + `dotenv`

Requires Python 3.10+.

```bash
git clone https://github.com/filipporomani/whatsapp-python.git
cd whatsapp-python
pip install ".[server]"
```

Docs: [GitHub wiki](https://github.com/filipporomani/whatsapp-python/wiki). What changed in 5.0: [RELEASE_NOTES_5.0.0.md](https://github.com/filipporomani/whatsapp-python/blob/HEAD/RELEASE_NOTES_5.0.0.md).

## Quick start

```python
from whatsapp import WhatsApp

messenger = WhatsApp(
    token="YOUR_ACCESS_TOKEN",
    phone_number_id={1: "YOUR_PHONE_NUMBER_ID"},
)

messenger.create_message(
    to="15551234567",
    content="Hello from whatsapp-python",
).send(sender=1)
```

Async (all `AsyncWhatsApp` methods are coroutines: use `await`):
