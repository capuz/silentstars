---
repo: "sivakumar-mahalingam/fastmrz"
name: "fastmrz"
description: "⚡Extracting the Machine Readable Zone (MRZ) from passport or any document images"
readmeQualityOk: true
url: "https://github.com/sivakumar-mahalingam/fastmrz"
homepage: "https://pypi.org/project/fastmrz"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["mrz", "mrz-scanner", "ocr", "passport", "passport-mrz", "python", "tesseract", "tesseract-ocr", "identity-document", "opencv"]
stars: 179
forks: 40
openIssues: 1
closedIssues: 24
watchers: 18
contributors: 8
recentReleases: 0
createdAt: "2024-03-17T11:13:21Z"
lastCommitAt: "2026-12-27T15:41:18Z"
lastReleaseAt: "2025-11-28T19:48:32Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 45
maintainers: ["sivakumar-mahalingam", "claude", "shivajisamaraweera"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/773325166/0118a7ca-67e8-4993-b31e-2b4085d77251"
---

# FastMRZ - Python Passport MRZ Reader, Parser and Validator

**An open-source Python MRZ scanner and OCR reader for passports, identity cards and visas.**

FastMRZ detects, reads, parses and validates machine-readable zones (MRZ) from passport, ID card and visa images,
PDFs, Base64 data and raw text. It combines OpenCV detection, a bundled ONNX recognition model and ICAO 9303
check-digit validation for KYC, AML, onboarding and identity verification workflows. It does not use or require
Tesseract, PaddleOCR, PyTorch or a GPU.

[Quick start](#quick-start) •
[Features](#features) •
[Identity verification](#identity-verification-use-cases) •
[Installation](#installation) •
[Usage](#usage) •
[API reference](#api-reference) •
[How it works](#how-it-works) •
[FAQ](#faq) •
[Documentation](#documentation) •
[Contributing](#contributing)

## Quick start

```bash
pip install fastmrz
```

```python
from fastmrz import FastMRZ

fast_mrz = FastMRZ()
details = fast_mrz.get_details("data/td3.jpg")
```
