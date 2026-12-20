---
repo: "guilyx/stm32-rpi-com"
name: "stm32-rpi-com"
description: "UART Data communication between STM32 and Raspberry Pi"
readmeQualityOk: true
url: "https://github.com/guilyx/stm32-rpi-com"
language: "C"
languages: ["C"]
languagePcts: [99]
topics: ["embedded", "raspberry-pi", "serial-communication", "stm32", "uart"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-01-08T13:21:49Z"
lastCommitAt: "2026-12-20T09:34:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 44
maintainers: ["guilyx"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fe647ba21ce38408d9d4ed30a12a59951b0b1f63e2f1b7ee5dfdbae92304bd8/guilyx/stm32-rpi-com"
---

# stm32-rpi-com

An STM32F4 board talks to a Raspberry Pi over UART. The STM32 sends a small framed value twice a second; the Pi reads the stream, finds the frames and prints the values.

_A real run of the receiver against [`simulate.py`](https://github.com/guilyx/stm32-rpi-com/blob/HEAD/rpi_reception/simulate.py), a fake STM32 on a pseudo-terminal. No board needed._

## Learn from this project

A small, complete embedded link: clocks and timers on the MCU, an interrupt that hands work to the main loop, a byte-level wire format, and a receiver that survives partial and corrupted reads. Flashcards and exercises in **[docs/LEARNING.md](https://github.com/guilyx/stm32-rpi-com/blob/HEAD/docs/LEARNING.md)**.

## How it works

```
STM32F407 (Discovery)                              Raspberry Pi
TIM6 IRQ ~1.93 Hz ──> flag ──> main loop           uart_reception.py
                               frame_build()         FrameReader.feed(chunk)
                               USART2 TX (PA2) ───>  RX (GPIO15)  /dev/serial0
                                  115200 8N1         parse() ──> values
```

One frame on the wire:
