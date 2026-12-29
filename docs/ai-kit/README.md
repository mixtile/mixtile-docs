---
sidebar_position: 0
sidebar_label: "Quick start"
description: "Install Mixtile AI Kit on Mixtile OS, download a model and run the first inference on RK3568 or RK3588."
---

# Mixtile AI Kit

Run vision, speech and language models on RK3568 and RK3588 boards. The same ARM64 container also detects RK1820 cards on an RK3588 host. Start by classifying a sample photo in the browser.

**[Applications by device](applications/README.md)** · **[Native C and C++ SDK](native-sdk/README.md)** · **[HTTP API and Python clients](http-api/README.md)**

## Install on Mixtile OS

To install Mixtile OS, open [Mixtile OS on GitHub](https://github.com/mixtile-rockchip/mixtile-os) and choose the image for your board under **Download**.

On the board, use ARM64 Ubuntu or Debian with systemd, sudo and the Rockchip NPU driver. Connect the board to the internet to download Docker, the container image and models.

:::caution[Use a trusted network]
The container runs with elevated privileges and listens on all IPv4 interfaces. The web interface opens without a login.
:::

Run the commands on the board. The Docker script reuses an existing installation or installs and starts Docker.

```bash title="Board terminal"
sudo apt-get update && sudo apt-get install -y git curl
git clone https://github.com/mixtile-rockchip/mixtile-ai-kit.git
cd mixtile-ai-kit
./install-docker.sh
```

Choose the data location before the first install, then run the command in the selected tab.

<Tabs>
<TabItem value="internal" label="Internal storage" default>

```bash
./install.sh
```

The installer stores data under `/var/lib/mixtile-ai/data`.

</TabItem>
<TabItem value="ssd" label="SSD mounted at /data">

Check that your SSD is mounted at `/data`. The installer stores data under `/data/mixtile-ai`.

```bash
mountpoint /data && ./install.sh --data-root /data
```

Keep the SSD mounted when you start or update the kit. See [Updates and storage](updates.md).

</TabItem>
</Tabs>

The installer pulls the application image and starts the `mixtile-ai` container. Get the board's LAN address and check the service.

```bash
hostname -I
curl -fsS http://127.0.0.1:8088/api/health
```

Look for `ready` in `readiness.state`. If the check fails, see [Troubleshooting](troubleshooting.md).

## Classify the sample photo

1. On a computer on the same network, open `http://<board-ip>:8088/`. Replace `<board-ip>` with the board's LAN address.
2. Open **Vision → Image classification**. If you see a device selector, choose the host NPU.
3. Select the model whose name starts with `resnet50-v2-7`. Confirm the download. The kit includes the application code and sample inputs. Each model downloads separately on first use.
4. Run the example with the sample cat. The first prediction should be **Egyptian cat**. Check the inference time, then upload another image and compare the predictions.

## Try another application

- **RK3568** supports [object detection](applications/vision/object-detection.md), [OCR](applications/vision/ocr.md) and [English speech transcription](applications/audio/streaming-transcription.md).
- **RK3588** can also run [multi-stream video detection](applications/vision/video-detection.md), [speech synthesis](applications/audio/speech-synthesis.md) and [local chat](applications/language/chat.md).
- **RK1820** adds accelerator options to supported applications. [Check the cards](rk1820.md), then try [finding a photo by describing it](applications/language/smart-search.md).

## Restart or update

After a board reboot, start the existing container on the host.

```bash
sudo docker start mixtile-ai
```

For upgrades, open **Settings → System Update** or run `./install.sh` again from the checkout. Both reuse the existing data directory.

[Source code](https://github.com/mixtile-rockchip/mixtile-ai-kit) · [Releases](https://github.com/mixtile-rockchip/mixtile-ai-kit/releases) · [Updates and storage](updates.md)
