---
title: Discovery and import
description: Back up existing files and import one skill from a registered target.
---

## Back up existing files

Before changing a real setup, save the source, config and affected targets.
This example assumes the default paths. Include any custom paths separately.
Keep the backup private. Agent directories can contain credentials.

```sh
backup=$(mktemp -d "$HOME/agentcfg-backup.XXXXXXXX") && (
  set -e
  for dir in "$HOME/.agentcfg" "$HOME/.claude" "$HOME/.codex"; do
    if test -d "$dir"; then cp -a "$dir" "$backup/"; fi
  done
  printf 'Backup saved in %s\n' "$backup"
)
```

Verify the copies before proceeding. A copied symlink still points to its original destination.
Back up that destination too.

## Choose a target

Interactive `agentcfg init` can discover targets and import files. To choose
each step yourself, initialize once with `agentcfg init --no-interactive`.
Inspect the catalog paths, then scan existing directories.

```sh
agentcfg discover --paths
agentcfg discover
```

If Claude Code has a skill named `review`, register the target in the config
and copy the skill into the source. Skip registration if already registered.

```sh
agentcfg discover --add claude
agentcfg import claude review
```

[Import](../../reference/cli/agentcfg_import/) skips existing source items.
**Using `--force` overwrites them.** Compare both versions first.
