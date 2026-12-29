---
sidebar_position: 1
description: "LLM Chat on RK3588 and RK1820 with Mixtile AI Kit."
---

# LLM Chat

**Language** · RK3588 · RK1820

## Start chatting

1. In Language open LLM Chat. Choose the host or RK1820, select a model and download it if prompted.
2. Set context and output limits before loading. Click **Load model** and wait for readiness before sending.
3. For images load a vision-language model, attach a picture and ask a question. Start a new conversation for a new image. Unload before switching targets or models.

## Choose a window

Input, images, history and output share the context. Limits depend on the export and card count. Two-card Qwen3-4B uses the native 2K graphs for the fast 2K window and the 32K export for longer windows. Generation speed in `tok/s` excludes model loading.

## Check limits and host models

```bash
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/chat/session" | python3 -m json.tool
curl -fsS "$BASE/api/application-models?app=chat"
```

`card_limits` and `placement_limits` report installed accelerator limits. See [Chat sessions](../../http-api/chat-sessions.md) for full requests. For repeated lists try a new chat and ask for a one-sentence summary.

## Import a chat model

- On RK3588 import a compatible `.rkllm` text model. Direct imports default to 1024 tokens. A ZIP manifest can declare 1024 to 4096 tokens.
- Single-card RK1820 chat uses a `rknn3-llm` package. The manifest accepts 1024 to 131072 tokens. Actual capacity depends on the export and card memory.
- Choose supported multi-stage and vision-language exports from Model Hub.

See [Import a model package](../../models/import.md) for the manifest and required files.
