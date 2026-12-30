---
title: Yocto
sidebar_position: 2
description: Download and install the Yocto image for Blade 3, a mainline-kernel image for BSP work, hardware bring-up and system customization.
---

# Yocto

## Overview

The Yocto image for Blade 3 is a Yocto-based system for Rockchip boards, maintained by Mixtile in its [project repository](https://github.com/mixtile-rockchip/focalcrest-rockchip-yocto). For Blade 3 it builds an image with the mainline Linux 6.18 kernel and U-Boot 2026.07.

The image is intended for BSP development, hardware bring-up and system customization. It is not a general-purpose distribution like Mixtile OS: it has no desktop, and it ships debugging and test tools instead of an application stack.

## Download

[focalcrest-image-base-rk3588-mixtile-blade3.wic](https://github.com/mixtile-rockchip/focalcrest-rockchip-yocto/releases/latest/download/focalcrest-image-base-rk3588-mixtile-blade3.wic)

## Install

The `.wic` file is a complete, uncompressed disk image for the eMMC, with U-Boot included. Write it as described in [Flashing an OS Image](/blade-3/getting-started/install-os).

This procedure has not yet been verified with the Yocto image.

## First Boot

:::danger
The image logs `root` in without a password over SSH and on the serial console, and USB ADB gives a shell without one. Do not connect Blade 3 to an untrusted network while it runs this image.
:::

You can reach the board in two ways:

- **Serial console.** Connect to the [debug UART](/blade-3/hardware-usage/debug-uart) at 1500000 baud. `root` is logged in automatically.
- **USB ADB.** Install `adb` from [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools). Connect **USB0/ADB**, the USB-C port next to the HDMI ports, to your computer, and power the board through **USB1/PD**. Then run:

  ```bash title="Host PC"
  adb devices
  adb shell
  ```

SSH is also enabled over Ethernet.

On first boot, the image grows the root partition and file system to fill the eMMC.

## Build from Source

The release image above is built from the same source, so you only need to build it yourself to customize the system.

These steps follow the build scripts and CI of the repository. They have not been tested as written here.

### Prerequisites

An x86_64 computer running Ubuntu 22.04 or 24.04, the host systems the project is tested on. Install the build dependencies:

```bash title="Host PC"
sudo apt-get update
sudo apt-get install -y --no-install-recommends gawk wget git diffstat unzip texinfo gcc \
    build-essential chrpath socat cpio python3 python3-pip python3-pexpect python3-git \
    python3-jinja2 python3-subunit xz-utils debianutils iputils-ping zstd liblz4-tool file \
    locales libacl1
sudo locale-gen en_US.UTF-8
```

On Ubuntu 24.04, BitBake also needs unprivileged user namespaces, which AppArmor restricts by default:

```bash title="Host PC"
sudo sysctl kernel.apparmor_restrict_unprivileged_userns=0
```

### Get the source

The upstream Yocto layers are Git submodules, so clone with `--recurse-submodules`:

```bash title="Host PC"
git clone --recurse-submodules https://github.com/mixtile-rockchip/focalcrest-rockchip-yocto.git
cd focalcrest-rockchip-yocto
```

### Configure the Blade 3 build

Create a build directory for Blade 3 and set the machine. Without a directory name, `setup-env.sh` uses `build-edge2`, and without the `MACHINE` line it builds for Edge 2.

```bash title="Host PC"
. ./setup-env.sh build-blade3
echo 'MACHINE = "rk3588-mixtile-blade3"' >> conf/auto.conf
```

`setup-env.sh` changes into the build directory. In a new shell, run `. ./setup-env.sh build-blade3` again from the repository directory before you build; the `MACHINE` line only needs to be added once.

### Build

```bash title="Host PC"
bitbake focalcrest-image-base
```

### Build output

The disk image is written to `tmp/deploy/images/rk3588-mixtile-blade3/` in the build directory:

```text
focalcrest-image-base-rk3588-mixtile-blade3.rootfs-<timestamp>.wic
```

Install it as described in [Install](#install).

:::warning
A self-built image has the same debug settings as the release image, including the `root` login without a password. Review the image configuration before you connect a self-built image to an untrusted network.
:::

The Blade 3 support is in the `layers/meta-focalcrest/` layer. The [project README](https://github.com/mixtile-rockchip/focalcrest-rockchip-yocto) describes the layer, the image and the supported machines.
