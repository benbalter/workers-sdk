---
"wrangler": patch
---

Stop installing the `cloudflare` SDK as a runtime dependency of Wrangler

Wrangler bundles the `cloudflare` SDK again, so installing Wrangler no longer pulls in its 36 transitive packages or prints the `node-domexception` deprecation warning. The SDK was only a runtime dependency so that one type in Wrangler's published declarations would resolve.

`experimental_getWranglerCommands()` now returns an explicit command-tree type with each command's `type`, `command`, `metadata`, `args`, `positionalArgs`, and `aliasOf`. It no longer exposes handler internals (`handler`, `validateArgs`, `behaviour`), which were never meant for documentation tooling and were what referenced the SDK.
