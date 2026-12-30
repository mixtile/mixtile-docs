---
sidebar_position: 5
description: The HDMI and DisplayPort outputs of Core 3588E V1.1.0, the display interfaces of V2.1.0, and how to check that a monitor is detected.
---

# Display

Core 3588E V1.1.0 has two display outputs, both on the edge connector:

| Output | Connector pins | Audio |
| --- | --- | --- |
| HDMI | 63–83, and 94 to 100 for CEC, hot-plug detect and DDC | Yes |
| DisplayPort | 39–59, and 88 to 92 for hot-plug detect and AUX | Yes |

The carrier board brings them to its ports. On the Leetop A206, they are one stacked connector on the rear edge: DP on top, HDMI below. See [Carrier Boards](./carrier-boards.md#a206-connector-locations).

You can use one monitor on each output at the same time. The module also has a MIPI DSI output; Mixtile OS sets up HDMI and DisplayPort, but not DSI.

The rest of this page describes V1.1.0. For V2.1.0, see [Core 3588E V2.1.0](#v2-1-0).

## Connect a monitor

Connect the monitor with the carrier board powered off, then power it on. The desktop edition of Mixtile OS shows the GNOME desktop on every connected monitor. The resolution and the arrangement of the monitors are set in **Settings** > **Displays**.

Monitors can also be connected and disconnected while the system is running.

## Check that a monitor is detected

On Mixtile OS, each output has a status file under `/sys/class/drm`:

```bash title="Core 3588E"
cat /sys/class/drm/card0-HDMI-A-1/status
cat /sys/class/drm/card0-DP-1/status
```

**Expected result:** `connected` for an output with a monitor attached, and `disconnected` for an output without one.

To see the modes a monitor offers, run:

```bash title="Core 3588E"
cat /sys/class/drm/card0-HDMI-A-1/modes
```

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The screen stays blank, and the carrier board's power LED is on | Connect the [serial console](/core-3588e/getting-started/connect#serial-console) and check that the system has started. On the server edition, the monitor shows only a login prompt. |
| The status of an output shows `connected` when no monitor is attached, and `disconnected` when one is | The carrier board passes the hot-plug signal to the module without inverting it. Mixtile OS expects the inverted signal of Jetson carrier boards. Use the other output, or a carrier board that supports the Jetson TX2 NX. |
| No sound through the monitor | In the sound settings, or with `aplay -l`, select the HDMI or DP audio device. |

## Core 3588E V2.1.0 \{#v2-1-0\}

Core 3588E V2.1.0 has two display interfaces:

| Interface | Connector pins |
| --- | --- |
| DP1: DP / eDP / HDMI | 63–83 (lanes and clock), 94 (CEC), 96 (hot-plug detect), 98 and 100 (AUX / DDC) |
| DP0: DP / eDP / USB 3.0 combo | 39–59 (lanes), 223 and 225 (AUX / USB sideband) |

On DP1, the carrier board selects eDP1 or HDMI1 with a resistor strap; the module default is eDP1. The DP0 group is shared with USB 3.0 port 0: a carrier board uses it for DP0/eDP display or for USB 3.0, not both.

On a Jetson Orin Nano-class carrier, connect the display to the DP1 group; the Waveshare JETSON-ORIN-IO-BASE has one DisplayPort output. See [Carrier Boards](./carrier-boards.md#carrier-boards-by-revision) and [V2.1.0 display signals](/core-3588e/hardware-usage/connector-pinout/?revision=v2#v2-display).
