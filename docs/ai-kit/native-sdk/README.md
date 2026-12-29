---
sidebar_position: 0
sidebar_label: "Build and run"
description: "Export the RKNN runtime, compile the C and C++ examples and classify a photo directly on the host NPU."
---

# Native C and C++ SDK

Build a C program to inspect a model and a C++ program to classify images on RK3568 or RK3588. Both call `librknnrt.so` directly. Docker supplies
the development files once. The compiled programs run without the portal,
an HTTP connection or an API token.

On an RK3588 host with RK1820 cards, these examples use the host NPU.
See [RK1820 accelerators](../rk1820.md)
for card selection and RKNN3 runtime setup.

## Prepare the board

Complete the [installation](../README.md#install-on-mixtile-os) once. Open the `mixtile-ai-kit` directory on the board. Use your normal board account for the build and inference.

```bash
sudo apt-get install -y build-essential cmake python3-pil
./sdk/export-runtime.sh
cmake -S sdk -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel 2
./sdk/prepare-example.py
```

The export copies `rknn_api.h`, `librknnrt.so`, the sample photo and the
ImageNet labels from the local `mixtile-ai` container into `runtime/`.
If you already have the Rockchip headers and library, configure CMake with
`-DRKNN_ROOT=/path/to/runtime`. That directory must contain
`include/rknn_api.h` and `lib/librknnrt.so`. The sample commands below use
the exported photo and labels in `runtime/examples/`.

`prepare-example.py` detects the chip from the device tree, downloads its
ResNet-50 export and verifies the checksum. It reuses a matching
`models/resnet50.rknn` on later runs. It also converts the photo to
`models/crop.rgb`. Run preparation separately on each board.

## Inspect a model in C

```bash
./build/inspect_model models/resnet50.rknn
```

Look for the runtime and driver versions followed by `Inputs 1` and
`Outputs 1`. To check a different model, replace the path with the file
you converted for this board.

```bash
./build/inspect_model "$HOME/models/my-model.rknn"
```

[inspect_model.c](https://github.com/mixtile-rockchip/mixtile-ai-kit/blob/main/sdk/examples/inspect_model.c) opens the model, queries the
runtime and tensor counts, then closes it. This checks whether the driver
can load the graph. Inference also requires matching inputs and a decoder
for that model's outputs.

## Classify a photo in C++

```bash
./build/classify models/resnet50.rknn models/crop.rgb runtime/examples/synset.txt
```

The sample should print `Top 1 [285] n02124075 Egyptian cat` and a time in
milliseconds. The timer covers `mixtile_infer`, including input submission,
NPU execution and output retrieval. It excludes model loading and image decoding.

For your own image, copy it to the board and change the path below. Each
preparation replaces `models/crop.rgb`.

```bash
./sdk/prepare-example.py --image "$HOME/photo.jpg"
./build/classify models/resnet50.rknn models/crop.rgb runtime/examples/synset.txt
```

[prepare-example.py](https://github.com/mixtile-rockchip/mixtile-ai-kit/blob/main/sdk/prepare-example.py) applies EXIF orientation, converts
to RGB, scales the short side to 256 pixels and takes a 224 × 224 center
crop. [classify.cpp](https://github.com/mixtile-rockchip/mixtile-ai-kit/blob/main/sdk/examples/classify.cpp) expects a packed RGB24 buffer
of exactly 150,528 bytes. Run `./sdk/prepare-example.py` again to restore
the sample.

## Next steps

- [Classify frames from a local video, RTSP stream or USB camera](video-and-cameras.md).
- [Link the SDK to a C or C++ application](integration.md).
