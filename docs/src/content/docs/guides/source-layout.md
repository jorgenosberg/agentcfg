---
title: Source layout
description: How the agentcfg source tree is organized and how to point it elsewhere.
---

```
<source>/
  skills/<name>/SKILL.md     # skill bundles
  hooks/<name>.sh            # shared hooks
  context/CLAUDE.md          # shared instruction files
  context/AGENTS.md
  commands/<name>.md         # slash commands and prompt templates
  extensions/<name>          # local plugins/extensions, as files or directories
```

Source path is configurable. Default: `~/.agentcfg/source/`. Point at any existing directory via `agentcfg init --source PATH` or by editing `~/.agentcfg/config.json`.

See the [CLI reference](../../reference/cli/agentcfg_init/) for `init` flags.

## Override one target

To register a separate Codex directory with copies, create the directory
and save the target in your config.

```sh
mkdir -p "$HOME/demo-codex"
agentcfg target add demo "$HOME/demo-codex" --agent codex --strategy copy
```

The target's `strategy` takes precedence over `default_strategy`.
The agent profile supplies the directory layout. If you set `subdirs` on
a target in `config.json`, it replaces the **entire** mapping.
For example, `"subdirs": {"skill": "skills"}` enables only skills.
