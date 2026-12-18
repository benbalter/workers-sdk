---
"wrangler": minor
---

Narrow the return type of the experimental `experimental_getWranglerCommands()` API

`experimental_getWranglerCommands()` returns an explicit command-tree type with each command's `type`, `command`, `metadata`, `args`, `positionalArgs`, and `aliasOf`. Handler internals (`handler`, `validateArgs`, `behaviour`) are no longer part of the type, since they referenced the `cloudflare` SDK, which isn't installed with Wrangler. The runtime objects are unchanged. This is a breaking change to an experimental API.
