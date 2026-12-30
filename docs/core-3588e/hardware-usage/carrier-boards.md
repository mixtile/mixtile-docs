---
sidebar_position: 1
description: Select a carrier board for Core 3588E V1.1.0 or V2.1.0, compare the reference carrier boards, and find connector locations, power inputs and controls.
---

# Carrier Boards

Core 3588E needs a carrier board. The carrier board provides the power input and all the ports, and it decides which of the module's interfaces you can reach.

:::info[Check your module revision first]

- **Core 3588E V1.1.0** uses carrier boards for the **Jetson TX2 NX**.
- **Core 3588E V2.1.0** uses pin definitions designed for **NVIDIA Jetson Orin Nano** carrier boards; the carrier must route the DP1 group to the display connector.

The two revisions use the same 260-pin connector, but not all the same pins. Do not assume that a carrier board for one revision works with the other. See [Identify Your Revision](./README.md#identify-your-revision) and the [pin-function comparison](/core-3588e/download#hardware-documents).

:::

## Choose a Carrier Board \{#carrier-boards-by-revision\}

<div className="carrier-table">

| Item | Core 3588E V1.1.0 | Core 3588E D5 (V2.1.0) |
| --- | --- | --- |
| Reference carrier | **Leetop A206** | **Waveshare JETSON-ORIN-IO-BASE** |
| Other carrier boards | Seeed J202; NVIDIA P3449-B01 | Jetson Orin Nano-class carriers with display on DP1 group |
| Interfaces | HDMI + DisplayPort; Gigabit Ethernet; 4 x USB 3.0 Type-A | DisplayPort (DP1); RJ45 Gigabit Ethernet; 4 x USB Type-A, 1 x USB Type-C (burning/data) |
| Notes | Used in the step-by-step examples for V1.1.0 | Used in the step-by-step examples for V2.1.0; check the pin-function comparison |

</div>

Use a carrier board whose manufacturer lists the module revision you have.

- **For Core 3588E V1.1.0:** use a carrier board that supports the Jetson TX2 NX. Carrier boards made only for other Jetson modules may use some pins differently. The Jetson Orin Nano, for example, has USB and PCIe on pins where Core 3588E V1.1.0 has DisplayPort, camera and SD card signals.
- **For Core 3588E V2.1.0:** check the pin-function comparison and use an Orin Nano-class carrier with the display on the DP1 group, such as the Waveshare JETSON-ORIN-IO-BASE. Some pins differ from the Jetson Orin Nano and from V1.1.0; see [V2.1.0 pin assignment](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-pin-assignment).

Other carrier boards:

- **Seeed J202 (for Core 3588E V1.1.0):** Jetson Nano / Xavier NX layout. Its display and Ethernet pin mapping matches the A206; Mixtile expects it to work with the current Mixtile OS image.
- **NVIDIA P3449-B01 (for Core 3588E V1.1.0):** developer-kit carrier with the same display mapping as the A206.
- **Other Orin Nano-class carriers (for Core 3588E V2.1.0):** the carrier must route the DP1 group to the display connector. Check the pin-function comparison before selecting one; see [V2.1.0 pin assignment](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-pin-assignment).

On another carrier board, the interfaces of the module are the same, but they may reach different connectors, or none at all. Check the carrier board's documentation for:

- The power input and the adapter it needs, see [Power Supply](/core-3588e/getting-started/power-supply)
- The USB port connected to USB 2.0 port 0 of the module, which is used for [flashing](/core-3588e/getting-started/install-os)
- The header connected to the debug UART, UART2, for the [serial console](/core-3588e/getting-started/connect#serial-console)

## Connector Locations

<RevisionTabs queryString="revision" defaultValue="v1">
<TabItem value="v1" label="Core 3588E V1.1.0">

### Leetop A206 Carrier Board \{#leetop-a206-carrier-board\}

The Leetop A206 is the reference carrier board for Core 3588E V1.1.0 in this documentation. It is a carrier board for the Jetson TX2 NX.

#### A206 Connector Locations \{#a206-connector-locations\}

The numbers in Figures 1 to 3 match the tables below.

**Top side**

<div className="carrier-view">
<div className="carrier-view-figure">

![Top side of the Leetop A206 with numbered markers 1 to 8: SO-DIMM socket, button header, CAN header, fan header, 40-pin header, two CSI camera connectors, PoE header and power LED](/img/docs/core-3588e/core-3588e-a206-locator.webp)

_Figure 1. Leetop A206, top side_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 1 | SO-DIMM socket | [Holds the module](/core-3588e/getting-started/quick-start#step-1-seat-the-module-on-the-carrier-board) |
| 2 | Button header | [Debug UART](./debug-uart.md), power button and reset |
| 3 | CAN header | CAN bus |
| 4 | Fan header | [Heatsink fan](/core-3588e/accessories), 5 V PWM |
| 5 | 40-pin header | [UART, I²C, SPI, I²S and GPIO](./40-pin-header.md), at 3.3 V |
| 6 | 2 x CSI camera, CAM0 and CAM1 | [MIPI CSI cameras](./mipi-csi.md) |
| 7 | PoE header | Optional Power over Ethernet module |
| 8 | Power LED | Blinks once the system is running |

</div>
</div>

**Rear edge**

<div className="carrier-view">
<div className="carrier-view-figure">

![Rear edge of the Leetop A206 with numbered markers 9 to 13: DC power jack, the stacked DP and HDMI connector, four USB 3.0 ports, Ethernet and micro-USB](/img/docs/core-3588e/core-3588e-a206-rear-io.webp)

_Figure 2. Leetop A206, rear edge_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 9 | DC power jack | [Power input](/core-3588e/getting-started/power-supply), 9 V to 19 V DC |
| 10 | DP (upper), HDMI (lower) | [Monitor](./display.md) |
| 11 | 4 x USB 3.0 | Keyboard, mouse, storage and other USB devices |
| 12 | Ethernet | Gigabit Ethernet |
| 13 | Micro-USB, J5 | [Flashing an OS image](/core-3588e/getting-started/install-os) |

</div>
</div>

**Bottom side**

<div className="carrier-view">
<div className="carrier-view-figure">

![Bottom side of the Leetop A206 with numbered markers 14 to 16: M.2 Key E socket J10, M.2 Key M socket J11 and RTC battery holder](/img/docs/core-3588e/core-3588e-a206-bottom.webp)

_Figure 3. Leetop A206, bottom side_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 14 | M.2 Key E, J10 | [Wi-Fi and Bluetooth card](./m2.md#wi-fi-and-bluetooth-card) |
| 15 | M.2 Key M, J11 | [NVMe SSD](./m2.md#nvme-ssd) |
| 16 | RTC battery holder | [Backup battery for the RTC](./rtc.md), CR1225 |

</div>
</div>

#### Jetson TX2 NX Compatibility \{#jetson-tx2-nx-compatibility\}

Core 3588E V1.1.0 is built to the Jetson TX2 NX module standard, so it drops into carrier boards made for that module. It is not a Jetson: it has a Rockchip SoC and runs Rockchip software.

| Aspect | Core 3588E V1.1.0 |
| --- | --- |
| Size and mounting | Same as the Jetson TX2 NX: 69.6 x 45 mm, with the mounting holes in the same places |
| Connector | 260-pin SO-DIMM edge connector, same as the Jetson TX2 NX |
| Pin assignment | Every signal of the Jetson TX2 NX is on the same pin. Core 3588E also uses pins 148 to 157, which are reserved on the Jetson TX2 NX, for PCIe lanes 2 and 3. |
| Carrier boards | Carrier boards that support the Jetson TX2 NX |
| Software | Mixtile OS, or another system built for Core 3588E. NVIDIA software, such as JetPack, L4T, CUDA, TensorRT and DeepStream, does not run on it. |
| AI acceleration | The RK3588 NPU, programmed with Rockchip's RKNN toolkits. See [AI](/core-3588e/application-development/ai). |

For every pin, see [260-pin Connector](./connector-pinout.md) and the [pin comparison with the Jetson TX2 NX and the Jetson Orin Nano](pathname:///files/core-3588e/core3588e_jetson_pin_comparison_rev01.pdf) (PDF).

</TabItem>
<TabItem value="v2" label="Core 3588E V2.1.0">

### Waveshare JETSON-ORIN-IO-BASE Carrier Board (V2.1.0) \{#waveshare-orin-io-base\}

The Waveshare JETSON-ORIN-IO-BASE is the reference carrier board for Core 3588E V2.1.0 in this documentation. It provides a DisplayPort output on the DP1 group.

#### Waveshare Connector Locations \{#waveshare-connector-locations\}

The numbers in Figures 1 to 3 match the tables below.

**Top side**

<div className="carrier-view">
<div className="carrier-view-figure">

![Top side of the Waveshare JETSON-ORIN-IO-BASE with numbered markers 1 to 5: SO-DIMM socket, 12-pin header, CSI camera connectors, 40-pin GPIO header and 4-pin PWM fan header](/img/docs/core-3588e/core-3588e-waveshare-base-top.webp)

_Figure 1. Waveshare JETSON-ORIN-IO-BASE, top side_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 1 | SO-DIMM socket | [Holds the module](/core-3588e/getting-started/quick-start#step-1-seat-the-module-on-the-carrier-board) |
| 2 | 12-pin header | Power supply, reset, force recovery, serial debug, auto power-up enable and power indicator |
| 3 | 2 x CSI camera connectors | CSI cameras; an adapter cable is required |
| 4 | 40-pin GPIO header | 40-pin expansion header |
| 5 | 4-pin PWM fan header | Heatsink fan |

</div>
</div>

**Rear edge**

<div className="carrier-view">
<div className="carrier-view-figure">

![Rear edge of the Waveshare JETSON-ORIN-IO-BASE with numbered markers 6 to 10: DC power jack, DisplayPort, four USB Type-A ports, RJ45 Ethernet and USB Type-C](/img/docs/core-3588e/core-3588e-waveshare-base-side.webp)

_Figure 2. Waveshare JETSON-ORIN-IO-BASE, rear edge_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 6 | DC power jack | [Power input](/core-3588e/getting-started/power-supply), 9 V to 19 V DC, 5.5 x 2.5 mm plug |
| 7 | DisplayPort connector | [Monitor](./display.md#v2-1-0), on the DP1 group |
| 8 | 4 x USB 3.2 Gen2 Type-A | Keyboard, mouse, storage and other USB devices |
| 9 | RJ45 Ethernet | Gigabit Ethernet |
| 10 | USB Type-C | System burning and data communication |

</div>
</div>

**Bottom side**

<div className="carrier-view">
<div className="carrier-view-figure">

![Bottom side of the Waveshare JETSON-ORIN-IO-BASE with numbered markers 11 to 14: M.2 Key E socket, two M.2 Key M sockets and RTC battery header](/img/docs/core-3588e/core-3588e-waveshare-base-bottom.webp)

_Figure 3. Waveshare JETSON-ORIN-IO-BASE, bottom side_

</div>
<div className="carrier-view-table">

| # | Connector | What it is for |
| ---: | --- | --- |
| 11 | M.2 Key E | Wireless NIC |
| 12 | M.2 Key M | NVMe SSD |
| 13 | M.2 Key M | NVMe SSD |
| 14 | RTC battery header | Backup battery for the RTC, PH1.25 2-pin |

</div>
</div>

#### Waveshare Specifications

| Item | Details |
| --- | --- |
| Supported module | Core 3588E D5 (V2.1.0) |
| Display | 1 x DisplayPort, on the DP1 group |
| Power | DC power jack, 9 V to 19 V, 5.5 x 2.5 mm plug |
| Dimensions | 90.5 x 103 mm |

See [Display](./display.md#v2-1-0) for the DP1 and DP0 display interfaces.

#### Power and Controls

- **Power input.** Connect a 9 V to 19 V DC adapter (5.5 x 2.5 mm plug) to the DC power jack.
- **USB Type-C.** Used for system burning and data communication; connect a USB data cable to this port for [flashing an OS image](/core-3588e/getting-started/install-os).

See the [Waveshare JETSON-ORIN-IO-BASE product page](https://www.waveshare.com/jetson-orin-io-base.htm) and its wiki for the full board documentation, connector locations and pinouts. For the Core 3588E V2.1.0 pins, see [V2.1.0 pin assignment](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-pin-assignment).

</TabItem>
</RevisionTabs>
