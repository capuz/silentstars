---
repo: "Hari-Priyan08/UART-Communication-Protocol"
name: "UART-Communication-Protocol"
description: "UART Transmitter and Receiver implementation in Verilog HDL using Xilinx Vivado with simulation and verification."
readmeQualityOk: true
url: "https://github.com/Hari-Priyan08/UART-Communication-Protocol"
language: "Verilog"
languages: ["Verilog"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T03:43:14Z"
lastCommitAt: "2026-12-19T09:34:13Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 20
maintainers: ["Hari-Priyan08"]
openGraphImageUrl: "https://opengraph.githubassets.com/9301d20fb376186f8ff490611bf4ec1bc3335913d18e064c48a20666a622d59d/Hari-Priyan08/UART-Communication-Protocol"
discussionCount: 0
---

# UART on FPGA · Verilog loopback

**Arty S7-50 project** &nbsp; / &nbsp; Vivado 2018.2 &nbsp; / &nbsp; 8 data bits · no parity · 1 stop bit

What happens between a parallel write and a received byte? This design serializes the input, feeds the TX signal straight back into the receiver and raises `rdy` when the byte is available.

[Run the byte sweep](#verify-all-256-bytes) · [Inspect the RTL](https://github.com/Hari-Priyan08/UART-Communication-Protocol/blob/HEAD/rtl/) · [Original testbench](https://github.com/Hari-Priyan08/UART-Communication-Protocol/blob/HEAD/sim/uart_top_tb.v)

## Follow one byte

```mermaid
flowchart LR
    W["Write 0x56"] --> T["TX state machine"]
    T -->|"Serial TX"| R["RX sampler"]
    R --> D["Read 0x56"]
    B["Baud generator"] -->|"1×"| T
    B -->|"16×"| R
```

For `0x56`, the data bits leave the transmitter in the order **0 1 1 0 1 0 1 0**. The start bit pulls the line low. The stop bit returns it high.
