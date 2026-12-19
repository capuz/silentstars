---
repo: "CrownYou/Information-Security-Toolbox"
name: "Information-Security-Toolbox"
description: "This program includes steganography, RSA, ECC asymmetric encryption and decryption, digital signatures, lattice cryptography, threshold signatures, AES symmetric encryption and decryption, the DH key exchange algorithm, Shamir secret sharing, CKKS homomorphic encryption, and hash computation, among other functions. This software is easy to use, simple to get started with, and has clear logic, aiming to provide users with a range of convenient, secure, and reliable data protection solutions."
originalDescription: "这款程序中包括了隐写术、RSA、ECC非对称加解密、数字签名、格密码、门限签名、AES对称加解密、DH密钥交换算法、Shamir秘密共享算法、CKKS同态加密以及哈希计算等多种功能。这个软件使用方便、上手简单、使用逻辑清晰，旨在为用户提供一系列方便、安全和可靠的数据保护解决方案。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CrownYou/Information-Security-Toolbox"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["aes", "python", "rsa"]
stars: 115
forks: 8
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-03-02T06:45:35Z"
lastCommitAt: "2026-12-19T16:47:36Z"
lastReleaseAt: "2023-06-11T14:52:36Z"
status: "thriving"
tags: []
healthScore: 68
undervaluedScore: 17
maintainers: ["CrownYou"]
openGraphImageUrl: "https://opengraph.githubassets.com/e810f6eb7d99f103b14059b9398195a3260444abc18bf5616a871612f5dc3d30/CrownYou/Information-Security-Toolbox"
discussionCount: 3
---

# 信安工具箱 · PySide6 重构版

信安工具箱 is a collection of encryption, decryption, and steganography tools that runs entirely offline. This repository hosts the PySide6 refactored edition: the interface has been switched to Qt, while the algorithms, file formats, and most constants are carried over from the original Tkinter version. The source code, help text, and threshold signature algorithm are all bundled with the repository, so it runs from any directory you copy it to.

Navigation has two levels: 8 categories, 17 groups, and 56 feature pages. All of them are wired to the page factory, with no 'pending migration' placeholder pages. The program makes no network requests.

## Running the Program

### Environment

Environment used for development and testing:

- Python 3.9.13
- PySide6 6.10.3
- pycryptodome、cryptography、numpy、opencv-python、Pillow
- jieba、zero_width_lib
- tenseal (required for the homomorphic encryption page)
- pqcrypto (required for the ML-KEM comparison page and the ML-DSA digital signature page)
- imageio-ffmpeg or a system ffmpeg (used when writing video to check and merge audio tracks; video cannot be written without it)

Install dependencies:
