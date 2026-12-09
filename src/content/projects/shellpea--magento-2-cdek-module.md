---
repo: "shellpea/Magento-2-CDEK-Module"
name: "Magento-2-CDEK-Module"
description: "Magento 2 module for CDEK Delivery"
originalDescription: "Magento 2 module for CDEK Delivery"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/shellpea/Magento-2-CDEK-Module"
language: "PHP"
languages: ["PHP"]
languagePcts: [69]
stars: 13
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2023-11-10T10:59:38Z"
lastCommitAt: "2026-12-09T17:12:48Z"
lastReleaseAt: "2023-11-10T12:06:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 25
maintainers: ["AlexDroomer"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac51f18d15068cf24bebc9715975d13eb5d7b5924aee1c1313310fd9979cca8a/shellpea/Magento-2-CDEK-Module"
---

# Shellpea_CDEK module
[Made by Shellpea](https://shellpea.com/)

________________
# Module features
* parcel delivery across Russia by the CDEK transport company
* the Посылка and Экономичная посылка tariffs are implemented
* shipping cost calculation
    * to a pickup point (PVZ)
    * to a parcel locker (postamat)
    * by courier
* option to select a PVZ at checkout for the tariff that delivers to a warehouse
* option to select a parcel locker at checkout for the tariff that delivers to a parcel locker
* creating orders in the CDEK information system
* generating printed barcode labels (ШК-мест)
* order tracking
* option to choose how parcels are delivered to the CDEK transport company
  * on your own, to a PVZ
  * via courier
________________
# Module setup
## Step 1. Sign a contract with CDEK.
A contract with the CDEK delivery service is required to use this module.  
If you do not have one yet, you can sign one [here](https://www.cdek.ru/ru/B2C-B2B-FORM/).  
## Step 2. Install the CDEK module
```
composer require shellpea/magento-cdek-shipping
```
## Step 3. Enable CDEK for your store.
1.
