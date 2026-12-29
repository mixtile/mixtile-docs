---
sidebar_position: 4
description: "Document reranking on RK3588 and RK1820 with Mixtile AI Kit."
---

# Document reranking

**Language** · RK3588 · RK1820

Enter a query and two candidates to compare relevance. Keep the query fixed and change one candidate to test the ranking.

## Compare two passages on RK3588

```bash
BASE=http://127.0.0.1:8088
curl -fsS -H 'Content-Type: application/json' \
  -d '{"text":"Where is the train station?","sentences":["The station is beside the park.","The library opens at nine."]}' "$BASE/api/examples/rerank"
```

The host requires exactly two entries in `sentences`. Limit the query and each passage to 240 characters. Read `result`. On RK1820, Qwen3-Reranker scores a query and one passage.
