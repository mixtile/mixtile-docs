---
sidebar_position: 3
description: "Smart search on RK3588 and RK1820 with Mixtile AI Kit."
---

# Smart search

**Language** · RK3588 · RK1820

Open **Language → Smart search** to find a photo or passage by describing it. Click **Search** to start immediately, or choose **Load model** to prepare the collection before the first query.

## Search the sample gallery

1. Choose **RK1820** and download `gme-Qwen2-VL-2B-Instruct`. One free card is enough.
2. Select **Images** and search for `A cup of coffee`. The coffee photo should appear first.
3. Try `A cat` to see the ranking change. Use **Replace gallery** to upload up to seven JPEG, PNG or WebP images.

![Smart search ranks the coffee photo first among six images.](./smart-search.jpg)

## Find a passage

Keep GME loaded, or choose Qwen3-Embedding-0.6B on RK1820 or MiniLM on RK3588. Use English with MiniLM.

Select **Passages** and ask `How can I watch a live camera?`. The passage about an RTSP address should rank first. Use **Edit passages** to enter up to seven passages, one per line.

![A question about watching a live camera matches the passage about RTSP.](./passages.jpg)

## Read the results

The highest cosine similarity ranks first. Scores can be negative and do not represent probabilities. The displayed inference time excludes model loading. The first run includes the work of encoding the collection.

A loaded session reuses unchanged items. MiniLM runs once per request unless you preload it. Choose **Unload model** to free resources immediately. Switching models, leaving the page or waiting 60 seconds without searching also releases the model.

## Search on RK1820 over HTTP

```bash
BASE=http://127.0.0.1:8088
curl -fsS -H 'Content-Type: application/json' \
  -d '{"model":"gme-Qwen2-VL-2B-Instruct","prompt":"A cat","images":["coffee.jpg","chelsea.jpg","bus.jpg"]}' "$BASE/api/rk1820/search"
curl -fsS -H 'Content-Type: application/json' \
  -d '{"model":"gme-Qwen2-VL-2B-Instruct","prompt":"A child rides a bike.","passages":["A meeting starts soon.","A kid is cycling."]}' "$BASE/api/rk1820/search"
```

Read the zero-based `index` and `score` in each item of `results`. For a custom image, replace a sample name with `{"media":"BASE64_JPEG"}`. Requests without a session token release the card immediately.

## Compare passages on RK3588

```bash
BASE=http://127.0.0.1:8088
curl -fsS -H 'Content-Type: application/json' \
  -d '{"sentences":["A child rides a bike.","A kid is cycling.","A meeting starts soon."]}' "$BASE/api/examples/embedding"
```

The first sentence is the query. Use up to 240 characters per text. Read the score for each passage in `result`.
