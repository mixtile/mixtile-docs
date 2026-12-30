---
sidebar_position: 7
description: Download Mixtile OS images, Rockchip Flash Tool, other operating systems and hardware documents for Core 3588E.
---

# Downloads

## Mixtile OS

Mixtile OS is the official operating system for Core 3588E. The links below download images from the [current Mixtile OS release](https://github.com/mixtile-rockchip/mixtile-os/releases/latest). The current images support both Core 3588E V1.1.0 and V2.1.0: U-Boot reads the board ID and selects the matching device tree. Pick one image:

- **Edition.** Choose **Desktop** to use the module with a monitor, keyboard and mouse. Choose **Server** to use it without a monitor, over SSH or the serial console.
- **Distribution.** All four give the same hardware support on Core 3588E. Choose the one your software is packaged for. If you are following another guide, use the distribution that guide was written for.

<div className="download-table">

| Distribution | Desktop (.img.xz) | Server (.img.xz) |
| --- | --- | --- |
| Ubuntu 24.04 LTS | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/ubuntu-24.04-desktop-arm64-mixtile-core3588e.img.xz) | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/ubuntu-24.04-server-arm64-mixtile-core3588e.img.xz) |
| Ubuntu 26.04 LTS | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/ubuntu-26.04-desktop-arm64-mixtile-core3588e.img.xz) | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/ubuntu-26.04-server-arm64-mixtile-core3588e.img.xz) |
| Debian 12 | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/debian-12-desktop-arm64-mixtile-core3588e.img.xz) | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/debian-12-server-arm64-mixtile-core3588e.img.xz) |
| Debian 13 | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/debian-13-desktop-arm64-mixtile-core3588e.img.xz) | [Download](https://github.com/mixtile-rockchip/mixtile-os/releases/latest/download/debian-13-server-arm64-mixtile-core3588e.img.xz) |

</div>

## Flashing Tool

Rockchip Flash Tool writes an image to the module over USB. The links below download it from the [latest release](https://github.com/mixtile-rockchip/rockchip-flash-tool/releases/latest):

<div className="download-table">

| Operating system | Rockchip Flash Tool |
| --- | --- |
| Windows 10 or 11 | [Download ZIP](https://github.com/mixtile-rockchip/rockchip-flash-tool/releases/latest/download/Rockchip-Flash-Tool-windows-x64.zip) |
| macOS 13 or later | [Download DMG](https://github.com/mixtile-rockchip/rockchip-flash-tool/releases/latest/download/Rockchip-Flash-Tool-macOS-universal.dmg) |
| Linux x86_64 | [Download AppImage](https://github.com/mixtile-rockchip/rockchip-flash-tool/releases/latest/download/Rockchip-Flash-Tool-linux-x86_64.AppImage) |

</div>

For instructions, see [Flashing an OS Image](/core-3588e/getting-started/install-os).

## Other Operating Systems

<div className="download-table">

| System | Maintained by | Get it |
| --- | --- | --- |
| Yocto | Mixtile | [Download WIC](https://github.com/mixtile-rockchip/focalcrest-rockchip-yocto/releases/latest/download/focalcrest-image-base-rk3588-mixtile-core3588e.wic) |
| Armbian | Armbian community | [Visit board page](https://www.armbian.com/boards/mixtile-core3588e) |

</div>

## Hardware Documents

Choose the documents for the revision printed on your module. Not sure which revision you have? See [Identify Your Revision](/core-3588e/hardware-usage/#identify-your-revision).

<div className="download-table">

| Document | Core 3588E V1.1.0 | Core 3588E D5 (V2.1.0) |
| --- | --- | --- |
| Data sheet | [Download PDF](pathname:///files/core-3588e/core3588e_datasheet_v1.3.pdf) | [Download PDF](https://dh19rycdk230a.cloudfront.net/app/uploads/Mixtile-Core-3588E-V2.1.0-Data-Sheet-1.pdf) |
| Module schematic | [Download PDF](https://downloads.mixtile.com/core3588e/file/core3588e_schematic_drawing_v1_1_0_20230922.pdf) | [Download PDF](https://dh19rycdk230a.cloudfront.net/app/uploads/Schematic-of-Mixtile-Core-3588E-V2.1.0-For-Client.pdf) |
| Pin comparison | [TX2 NX &amp; Orin Nano (PDF)](pathname:///files/core-3588e/core3588e_jetson_pin_comparison_rev01.pdf) | [Orin Nano (XLSX)](https://dh19rycdk230a.cloudfront.net/app/uploads/Mixtile-Core-3588E-V2.1.0-Pin_Function-Comparision-with-Jetson-Orin-Nano-rev01-20260610.xlsx) |
| Development documents | <span className="doc-muted">—</span> | [Download ZIP](https://dh19rycdk230a.cloudfront.net/app/uploads/Mixtile-Core-3588E-V2.1.0-Development-Docs.zip) |
| Heatsink 3D model | <span className="doc-muted">—</span> | [Download ZIP](https://dh19rycdk230a.cloudfront.net/app/uploads/Core-3588E-D5-Heatsink-3D.zip) |
| 260-pin connector | [View V1.1.0 pinout](/core-3588e/hardware-usage/connector-pinout#pin-assignment) | [View V2.1.0 pinout](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-pin-assignment) |

</div>
