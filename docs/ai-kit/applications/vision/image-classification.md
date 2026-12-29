---
sidebar_position: 2
description: "Image classification on RK3568, RK3588, RK1820 with Mixtile AI Kit."
---

# Image classification

**Vision** · RK3568 · RK3588 · RK1820

Choose ResNet-50 or MobileNetV2 on the host, download it and classify the sample cat. With ResNet-50, look for **Egyptian cat** as the top label. Then upload a photo with a single subject and compare the predictions. For separate objects in a scene, use [object detection](object-detection.md).

## Classify a sample on RK1820

Select **RK1820** and download **MobileNetV2**. Run the cat sample and compare the top five labels with the host results.

```bash
BASE=http://127.0.0.1:8088
curl -fsS -H 'Content-Type: application/json' \
  -d '{"model":"MobileNetV2","cards":1,"image":"chelsea.jpg"}' "$BASE/api/rk1820/run"
```

Read the labels and scores in `text`. In our MobileNetV2 run, **tiger cat** and **Egyptian cat** tied for first place. Different models can rank the same image differently.

## Inspect the host model test catalog

```bash
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/model-test" | python3 -m json.tool
```

Choose an image and run the example. To integrate a host model, copy the [generated Python request](../../http-api/python.md) in its test dialog. It includes the actual filename, task and checksum. Generate a new request after switching models.

Alternatively, [build the native C++ classifier](../../native-sdk/README.md) on the board.
