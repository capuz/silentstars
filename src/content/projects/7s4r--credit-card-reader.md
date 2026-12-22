---
repo: "7s4r/credit-card-reader"
name: "credit-card-reader"
description: "Easy reading on credit cards over PC/SC or NFC with Node.js"
readmeQualityOk: true
url: "https://github.com/7s4r/credit-card-reader"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["smartcard", "pcsc", "emv", "emv-smartcard-protocol", "apdu", "apdu-commands", "creditcard", "nfc", "chip", "iso7816"]
stars: 27
forks: 11
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-05-14T10:16:54Z"
lastCommitAt: "2026-12-22T10:40:51Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 38
maintainers: ["7s4r"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa1b0ca29cbc1b91f0f3e6cfdb01177147a0cea5660439f82105ce1633adb8c2/7s4r/credit-card-reader"
---

# credit-card-reader

Easy reading on credit cards over PC/SC or NFC with Node.js

## Requirements

[Node.js](https://nodejs.org/) 22 (>= 22.21) or >= 24.10

For Debian/Ubuntu users, you must also install this packages:

```
apt-get install libpcsclite1 libpcsclite-dev pcscd
```

On MacOS, PC/SC is already installed.

## Hardware requirements

[Gemalto chip smart card reader](https://amzn.to/3caTTVQ)

[ACS NFC smard card reader](https://amzn.to/3v7zycu)

## Use as a library

```
npm install credit-card-reader
```

```js
import { Device, readCardData } from 'credit-card-reader'

const device = new Device()

device.on('error', console.error)

device.on('card-connected', async ({ card }) => {
  try {
    // { application, number, expiry, isValid }, or null if the card is not supported
    console.log(await readCardData(card))
  } catch (error) {
    console.error(error)
  }
})
```

`Card`, `ApduCommand`, `ApduResponse`, `hexUtil` and the EMV code tables are exported too.

## Run the scripts

Clone the repository, then install the dependencies.

```
npm install
```

## Get data from card by chip

```
node src/chip.js
```
