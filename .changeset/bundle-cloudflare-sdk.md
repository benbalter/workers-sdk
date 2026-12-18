---
"wrangler": patch
---

Stop installing the `cloudflare` SDK as a runtime dependency of Wrangler

Wrangler bundles the `cloudflare` SDK again, so installing Wrangler no longer pulls in its 36 transitive packages or prints the `node-domexception` deprecation warning.
