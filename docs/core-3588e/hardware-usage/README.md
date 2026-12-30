---
sidebar_position: 0
description: The hardware of Core 3588E, how the module and the carrier board divide the work, the reference carrier boards for each revision, and the module dimensions.
---

# Hardware Information

This page is the hardware reference for Core 3588E: what is on the module, what the carrier board adds, and where each connector sits. For how to use a specific interface, see the corresponding page in Hardware Usage.

For the full specifications, see [Key Parameters](/core-3588e/#key-parameters).

## Module and Carrier Board

Core 3588E is only the module. It holds the RK3588, the memory, the eMMC, the power management, the clocks, the real-time clock and the Ethernet PHY. All of its signals, and its 5 V power input, pass through the 260-pin SO-DIMM edge connector.

Every port you plug a cable into is on the carrier board. The carrier board decides which of the module's interfaces you can reach, and with which connector.

## Hardware Revisions

Core 3588E has two hardware revisions. They use the same 260-pin SO-DIMM connector and boot from the same Mixtile OS image, but differ in memory, storage, Ethernet, display and some pin functions.

### Identify Your Revision

Check the version printed on the module:

| Version printed on the module | Revision | Product page |
| --- | --- | --- |
| `V1.1.0` | Core 3588E V1.1.0 | [Core 3588E](https://www.mixtile.com/core-3588e/) |
| `V2.1.0` | Core 3588E D5 (V2.1.0) | [Core 3588E D5](https://www.mixtile.com/core-3588e-d5/) |

If the printed version is not visible, check the order details or send a photo of the module and the carrier board model to [Mixtile support](mailto:support@mixtile.com).

Use the matching revision when you choose the [pinout and hardware documents](./connector-pinout.md#overview) or a [carrier board](./carrier-boards.md#carrier-boards-by-revision).

| Feature | Core 3588E V1.1.0 | Core 3588E D5 (V2.1.0) |
| --- | --- | --- |
| Memory | LPDDR4 | LPDDR5 |
| Storage | 32 GB to 256 GB eMMC 5.1 | 32 GB, 64 GB or 128 GB eMMC 5.1 |
| Ethernet | RTL8211F-CG, 1 GbE (GMAC0/RGMII) | Intel I226-V, 2.5 GbE (PCIe 2.0 x1) |
| Display | Port 0 + Port 1: DisplayPort and HDMI at the same time | 1x DP/eDP/HDMI (DP1, default eDP1) + 1x DP/eDP/USB 3.0 combo (DP0) |
| Device tree | `rk3588-mixtile-core3588e.dtb` | `rk3588-mixtile-core3588e-v2.dtb` |

For V2.1.0, contact Mixtile for available memory capacities and confirm eMMC availability when ordering.

The current Mixtile OS image includes both device trees. U-Boot reads the board-ID ADC (SARADC channel 5) and selects the device tree that matches the module, so the same image boots either revision.

For the Core 3588E V2.1.0 pins, see [V2.1.0 pin assignment](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-pin-assignment). For carrier boards for each revision, see [Carrier Boards](./carrier-boards.md#carrier-boards-by-revision).

Unless noted, the module sections and interface pages describe Core 3588E V1.1.0 with the [Leetop A206](./carrier-boards.md#leetop-a206-carrier-board). For carrier board connector locations, see [Carrier Boards](./carrier-boards.md).

## Module Block Diagram

![Block diagram of Core 3588E: the RK3588 with power (PMIC and discrete power), Ethernet over RGMII, display outputs, MIPI CSI camera inputs, LPDDR4 and eMMC 5.1 on one side, and I²S, I²C, SPI, USB, PCIe, UART and CAN on the other](/img/docs/core-3588e/core-3588e-block-diagram.webp)

_Figure 1. Block diagram of Core 3588E V1.1.0_

## Module Interfaces

The module brings these interfaces to the edge connector. The pin of each signal is in [260-pin Connector](./connector-pinout.md).

| Interface | Description |
| --- | --- |
| Power | 5 V input, and the power-on and reset signals for the carrier board |
| [Display](./display.md) | One HDMI output and one DisplayPort output |
| [MIPI CSI](./mipi-csi.md) | Camera inputs CSI0 to CSI4 |
| MIPI DSI | One two-lane display output |
| [PCIe](./m2.md) | PCIe 3.0 x4 and PCIe 2.1 x1 |
| USB | One USB 3.0 port and three USB 2.0 ports |
| Ethernet | Gigabit Ethernet, with the PHY on the module |
| [UART](./40-pin-header.md#uart) | Debug UART and two UARTs with flow control |
| [I²C](./40-pin-header.md#i2c), SPI, I²S, GPIO | For expansion headers on the carrier board |
| CAN | One CAN controller |
| SD | One SD card interface |
| [RTC](./rtc.md) | Real-time clock on the module, with a backup battery input |

## Dimensions

![Outline drawing of Core 3588E: top view with the positions of the two screw holes and the two M2.5 nuts, side view with a 1.20 mm board thickness, and bottom view](/img/docs/core-3588e/core-3588e-dimensions.webp)

_Figure 2. Dimensions of Core 3588E, in millimetres_

The module measures 69.6 x 45 mm, the size of the Jetson TX2 NX, and the board is 1.2 mm thick. The two 2.7 mm screw holes, at the corners opposite the edge connector, fix it to the carrier board. The two M2.5 nuts on the module hold the heatsink.
