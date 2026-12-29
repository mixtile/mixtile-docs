---
sidebar_position: 0
sidebar_label: "Applications by device"
description: "Find supported vision, audio and language examples by chip and open their setup instructions."
---

# Applications by device

Select an application for its setup steps and examples. A check mark indicates support. [Download a compatible model](../models/README.md) before the first run.

On a board with [RK1820 cards](../rk1820.md), use **Run on** in the application to choose between the RK3588 host NPU and the cards.

## Vision

| Application | RK3568 | RK3588 | RK1820 |
| --- | :---: | :---: | :---: |
| [Image object detection](vision/object-detection.md) | ✓ | ✓ | ✓ |
| [Image classification](vision/image-classification.md) | ✓ | ✓ | ✓ |
| [Multi-stream object detection](vision/video-detection.md) | — | ✓ | ✓ |
| [Monocular depth estimation](vision/depth-estimation.md) | — | ✓ | — |
| [Open-vocabulary object detection](vision/open-vocabulary-detection.md) | — | ✓ | ✓ |
| [Multi-person pose estimation](vision/pose-estimation.md) | — | ✓ | ✓ |
| [Instance segmentation](vision/instance-segmentation.md) | ✓ | ✓ | ✓ |
| [Text detection and recognition](vision/ocr.md) | ✓ | ✓ | ✓ |
| [Oriented object detection](vision/oriented-detection.md) | ✓ | ✓ | — |
| [Image question answering](vision/image-question-answering.md) | — | — | ✓ |

## Audio

| Application | RK3568 | RK3588 | RK1820 |
| --- | :---: | :---: | :---: |
| [Streaming speech transcription](audio/streaming-transcription.md) | ✓ | ✓ | ✓ |
| [Multilingual recording transcription](audio/recording-transcription.md) | — | ✓ | — |
| [Speech synthesis](audio/speech-synthesis.md) | — | ✓ | — |

## Language

| Application | RK3568 | RK3588 | RK1820 |
| --- | :---: | :---: | :---: |
| [LLM Chat](language/chat.md) | — | ✓ | ✓ |
| [English–Chinese translation](language/translation.md) | — | ✓ | ✓ |
| [Smart search](language/smart-search.md) | — | ✓ | ✓ |
| [Document reranking](language/reranking.md) | — | ✓ | ✓ |
| [Text classification](language/text-classification.md) | — | — | ✓ |

## Identify the host and container

Run these commands on the board. When calling the HTTP examples from another computer, replace `127.0.0.1` with the board's LAN address.

Look for `rockchip,rk3568` or `rockchip,rk3588` in the device tree. On an ARM64 board, `uname -m` should return `aarch64`.

```bash
tr '\0' '\n' < /proc/device-tree/compatible
uname -m
sudo docker ps -a --filter name=mixtile-ai
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/sdk/environment?target=auto" | python3 -m json.tool
```

## Check utilization

Open **Device Monitor** for CPU, memory, temperature and host NPU activity. RK3588 exposes three NPU cores. RK1820 cards have separate readings. For missing values, [check the driver](../troubleshooting.md).
