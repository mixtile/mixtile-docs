---
sidebar_position: 9
description: "Oriented object detection on RK3568 and RK3588 with Mixtile AI Kit."
---

# Oriented object detection

**Vision** · RK3568 · RK3588

For ships or angled vehicles, choose a YOLOv8 OBB model on RK3568 or RK3588. Download the model and check that the outlines follow the long sides of ships in the harbor sample.

## List available host models

```bash
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/model-test" | python3 -m json.tool
```

Choose an image and run the example. To integrate a host model, copy the [generated Python request](../../http-api/python.md) in its test dialog. It includes the actual filename, task and checksum. Generate a new request after switching models. Choose the model for the `obb` task.
