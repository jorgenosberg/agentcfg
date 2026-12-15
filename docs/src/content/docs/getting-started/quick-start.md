---
title: Quick start
description: Import a Claude Code skill and link it into Codex in a temporary home.
---

[Install Agentcfg](../installation/) first. Run these commands in the same shell.
The subshell keeps the temporary home separate from your usual settings.

## Create a sample skill

Start a child shell. Stop if any command fails.

```sh
sh
```

```sh
export AGENTCFG_HOME="$(mktemp -d)"
test -d "$AGENTCFG_HOME" || exit 1
mkdir -p "$AGENTCFG_HOME/.claude/skills/review" "$AGENTCFG_HOME/.codex"
printf '%s\n' '---' 'name: review' 'description: Review a change' '---' 'List missing tests.' > "$AGENTCFG_HOME/.claude/skills/review/SKILL.md"
```

## Initialize and discover

Initialization writes `.agentcfg/config.json` and creates the [source tree](../../guides/source-layout/)
under the temporary home. The flag skips the setup wizard. Discovery alone only reads files.

```sh
agentcfg init --no-interactive
agentcfg discover
```

Look for `claude` and `codex`. Check the paths before continuing.

## Register both targets and import

Registration saves the two destinations in the config. Import copies the skill
to `.agentcfg/source/skills/review/`. The original stays in Claude Code.

```sh
agentcfg discover --add claude --add codex
agentcfg import claude review
```

## Check and install

With a source skill and registered targets, check where the skill is installed.
Status reads both targets. Expect `unmanaged` for the original Claude Code
skill and `n/a` for Codex.

```sh
agentcfg status
```

Install only into Codex. This writes a [link](../../guides/link-vs-copy/) under
`.codex/skills/`. Check the result and leave the child shell.

```sh
agentcfg install review --target codex
agentcfg status
exit
```

The temporary files remain for inspection. For real targets, [back up your files](../../guides/discovery-and-import/)
first. Run `agentcfg init` for guided setup if you have no config yet.
