---
title: Link vs copy
description: The two install strategies agentcfg supports, and when to use each.
---

- **`link`** (default) creates a symlink to the source. Editing through the link changes the source for every linked agent. Choose this when your agent follows symlinks.
- **`copy`** writes a separate snapshot. Choose this when the agent needs local files. Source edits take effect after you reinstall.

**Reinstalling can overwrite edits to managed copies.** [Back up your files](../discovery-and-import/) and merge local changes into the source first. To refresh only the Codex target after the quick start, run `agentcfg install review --target codex` in the same test home.

Set the strategy globally via `default_strategy`, or per-target via `strategy`, in `~/.agentcfg/config.json`.

See the [CLI reference](../../reference/cli/agentcfg_target_add/) for setting a target's strategy at creation time.
