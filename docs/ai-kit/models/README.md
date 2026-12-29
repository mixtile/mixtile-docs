---
sidebar_position: 0
sidebar_label: "Download and switch models"
---

# Download and switch models

## Start in an application

1. Open Vision, Audio or Language, choose a task and select the host or RK1820. The picker lists compatible models.
2. Choose a model and download source, then confirm. Fetch the entire package from one source. Select a sample or upload an input.
3. Stop previews or unload chat before switching models. Reopen the application if the list is stale.

## Start in Model Hub

**Model Hub** also lists other targets. Downloads for unsupported chips are disabled. Use **Run example** to test a download. Integration with a specific application depends on its input and output formats.

- For an ONNX file, [convert for your chip](conversion.md) before host NPU inference.
- For RKLLM files and ZIPs with custom code, see [Import a model package](import.md).
- Keep RK1820 stage graphs, weights and vocabulary together. For an older Qwen3-4B install, select Download to device again to fetch the added 2K files.

## Check model selections

```bash
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/examples/capabilities" | python3 -c '
import json, sys
for item in json.load(sys.stdin)["items"]:
    for device, app in item.get("targets", {"local":item}).items():
        print(item["id"], device, app["state"], app.get("selected", "-"))'
```

`selected` is the application model ID. Some accelerator applications expose `choices` and `models` without a `selected` field.

## Choose a detector

### Still images

In Vision, open Image object detection and choose the target first. Host YOLO choices vary by chip. On RK1820, download YOLO26s and check boxes and labels against the bus sample.

### Video detection

Check the [multi-stream application](../applications/vision/video-detection.md) picker. RK3588 uses compatible YOLOv5 exports. RK1820 video supports YOLOv5s, YOLOv6s, YOLOv8s and YOLO26s. Video also requires compatible decoding and postprocessing.

For custom models check input shape, resizing, output layout and class labels. Verify the model in Model Hub before checking its application picker.
