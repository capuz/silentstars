---
repo: "ide/circuitpython-https-server"
name: "circuitpython-https-server"
description: "An example HTTPS server written in CircuitPython for Raspberry Pi Pico W"
readmeQualityOk: true
url: "https://github.com/ide/circuitpython-https-server"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [58, 42]
stars: 9
forks: 0
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-02-26T16:10:36Z"
lastCommitAt: "2026-12-19T16:48:34Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 31
maintainers: ["ide"]
openGraphImageUrl: "https://opengraph.githubassets.com/11a9a1984bd792d58738ae554e27105a742dedad1a1568c53f44b25dbc6f369b/ide/circuitpython-https-server"
---

# CircuitPython HTTPS Web Server (for Raspberry Pi Pico W)

This is an example HTTPS web server written for [CircuitPython 11](https://circuitpython.org/) on a [Raspberry Pi Pico W](https://www.raspberrypi.com/documentation/microcontrollers/raspberry-pi-pico.html#raspberry-pi-pico-w-and-pico-wh) (or Pico 2 W). It runs both an HTTP server on port 80 and an HTTPS server on port 443 using `adafruit_httpserver`'s built-in TLS support and advertises `picow.local` over mDNS.

## Getting started

1. Install CircuitPython 11 on your Pico W and follow [Adafruit's guide to connecting your Pico W to Wi-Fi](https://learn.adafruit.com/pico-w-wifi-with-circuitpython/overview). Make sure you can run the basic Wi-Fi test successfully.

2. Add your Wi-Fi credentials to `settings.toml` on the `CIRCUITPY` drive:

   ```toml
   CIRCUITPY_WIFI_SSID = "your-network-name"
   CIRCUITPY_WIFI_PASSWORD = "your-network-password"
   ```

3. Clone this repository to your computer:

   ```sh
   git clone https://github.com/ide/circuitpython-https-server.git
   ```

4. Optional: generate your own self-signed ECDSA P-384 TLS certificate and private key (defaults to `picow.local` in `src/certificates/`):
