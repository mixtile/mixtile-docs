---
sidebar_position: 2
sidebar_label: "C and C++ integration"
---

# Integrate the native SDK

First [export the runtime and build the examples](README.md) on the target board.

## Link the library

Install the two headers, shared libraries and example binaries into a local
prefix. This also shows how to build the existing C++ example outside CMake.

```bash
cmake --install build --prefix "$PWD/dist"
c++ -std=c++17 sdk/examples/classify.cpp -Idist/include -Ldist/lib \
  -lmixtile_rknn -Wl,-rpath,'$ORIGIN/../lib' -o dist/bin/my-classifier
./dist/bin/my-classifier models/resnet50.rknn models/crop.rgb runtime/examples/synset.txt
```

Keep `bin/` and `lib/` together when moving the program. Supply your model,
labels and input separately. See [mixtile_rknn.h](https://github.com/mixtile-rockchip/mixtile-ai-kit/blob/main/sdk/mixtile_rknn.h) for the C API.

## Reuse the model context

1. Open the model once with `mixtile_open`. Inspect each input and output
   with `mixtile_counts` and `mixtile_tensor`.
2. Pack one `mixtile_input` per input. For this classifier use unsigned
   8-bit RGB in NHWC order. Convert BGR frames and remove row padding first.
3. Call `mixtile_infer`, then read float scores with `mixtile_output`.
   This example chooses the highest of 1,000 scores. Other models may need
   different preprocessing and decoding.
4. Consume or copy the outputs before `mixtile_release`. Release after
   every frame, then reuse the context. Call `mixtile_close` at shutdown.
   Serialize access to one context or use a separate context per thread.
