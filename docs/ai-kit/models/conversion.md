---
sidebar_position: 2
sidebar_label: "ONNX to RKNN"
---

# Convert ONNX to RKNN

## Choose the target

Open **Model Converter** and upload an ONNX file (up to 256 MiB) or choose an uploaded source. Analyze it and verify input size, channel order, normalization and output template.

1. Select `rk3568` or `rk3588` for the destination board. The workflow is shared. Each target needs its own RKNN export.
2. Start with an unquantized baseline, then evaluate [INT8](#prepare-calibration-data).
3. Open the completed job and download its `.rknn` artifact. The retained `.onnx` file is the original source.

## Verify the export

After [building the SDK](../native-sdk/README.md), run `./build/inspect_model PATH` on the target board. Then compare predictions on a fixed sample. The application picker also checks target, task and format. RK1820 needs a compatible RKNN3 export.

## Prepare calibration data

Use representative lighting, object sizes and backgrounds. Keep a separate validation set. Match resizing, padding, channel order and normalization between calibration and deployment.

## Validate in Model Converter

1. Build an unquantized baseline using the same model, chip and template.
2. Choose INT8 and supply the calibration data expected by the template. A ZIP can contain up to 500 entries, 128 MiB compressed and 256 MiB extracted.
3. Compare misses, false positives, memory and inference time on the same board. Keep inputs and thresholds fixed. Run several trials after loading. Check preprocessing before adjusting calibration data.
