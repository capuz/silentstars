---
repo: "woocommerce/woocommerce-product-bundles-bulk-discounts"
name: "woocommerce-product-bundles-bulk-discounts"
description: "Bulk discounts and dynamic pricing rules for WooCommerce Product Bundles."
readmeQualityOk: true
url: "https://github.com/woocommerce/woocommerce-product-bundles-bulk-discounts"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [77, 21]
stars: 17
forks: 4
openIssues: 0
closedIssues: 20
watchers: 7
contributors: 46
recentReleases: 2
createdAt: "2017-11-08T12:36:39Z"
lastCommitAt: "2026-12-27T07:44:13Z"
lastReleaseAt: "2024-09-19T06:26:56Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 45
maintainers: ["NeosinneR", "rtio"]
openGraphImageUrl: "https://opengraph.githubassets.com/13ce5adaa7dbe473d455fba812922d5f480e4afb408b735f9a0ea431566bd061/woocommerce/woocommerce-product-bundles-bulk-discounts"
---

# Product Bundles - Bulk Discounts

### What's This?

Mini-extension for [WooCommerce Product Bundles](https://woocommerce.com/products/product-bundles/) that allows you to create dynamic pricing rules and offer bulk quantity discounts.

### How It Works

To add bulk discounts to a Product Bundle, navigate to **Product Data > Bundled Products** and locate the **Bulk discounts** field. Add one discount rule per line using:

* quantity range format - e.g. **1 - 5 | 5**
* single quantity format - e.g. **6 | 10**
* "equal to or higher" format - e.g. **7+ | 15**

When a Product Bundle with bulk discounts is configured, the price total that's normally displayed above the add-to-cart button changes slightly to include some extra information:

* The current **Subtotal** (price before discount).
* The applicable **Discount** amount.
* The final **Total** (price after discount).

### Note

By default, bulk discounts are applied to the prices of all bundled products that are **Priced Individually**.

If a Product Bundle with bulk discount rules has a static/base **Regular Price** and/or **Sale Price**, its static/base price component will remain unchanged.
