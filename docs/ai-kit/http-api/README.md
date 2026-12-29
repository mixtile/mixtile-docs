---
sidebar_position: 0
sidebar_label: "Endpoints and access"
---

# HTTP endpoints and access

## Check the endpoint

Run the examples on the board with the portal running. On another computer, replace `127.0.0.1` with the LAN address of the board and use its configured port. Keep the portal on a trusted network.

```bash
BASE=http://127.0.0.1:8088
curl -fsS "$BASE/api/health"
curl -fsS "$BASE/api/examples/capabilities" | python3 -m json.tool
```

| Task | Endpoint and requirements |
| --- | --- |
| Discover applications | `GET /api/examples/capabilities` lists applications, targets and models |
| Test one model | `POST /api/model-test` requires `X-Model-Test: 1`. Copy the request code from the model test dialog |
| Resident chat | [Load, ask and unload](chat-sessions.md). Pass `X-Chat-Session` after loading |
| Video preview | [Start, read frames and stop](../applications/vision/video-detection.md). Pass `X-Preview-Session` after starting |
| Accelerators | [RK1820](../rk1820.md) uses `GET /api/rk1820` for discovery and `POST /api/rk1820/run` for one-shot inference |

For working client code, see the [Python examples](python.md).

## Developer API

Routes under `/v1/` require a developer key. Create one in **API Explorer** under key management. A host administrator can read the management credential locally with `sudo docker exec mixtile-ai cat /data/project/api-admin-token`. Reserve it for management operations. Put the developer key in the client environment as `AI_API_KEY` and keep it out of source code.

```bash
BASE=http://127.0.0.1:8088
curl -fsS -H "Authorization: Bearer $AI_API_KEY" "$BASE/v1/models"
```

The `/openapi.json` specification covers part of the API. Availability depends on the chip, installed models and services. Check credentials for 401, device and route for 404, downloads or card usage for 409. A 410 means the preview ended.
