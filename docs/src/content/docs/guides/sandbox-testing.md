---
title: Sandbox testing
description: Try agentcfg commands against an isolated home directory without touching your real agent configs.
---

Set `AGENTCFG_HOME` to a fresh directory to redirect home-relative paths. Explicit paths can still point outside it. This means its own state (`~/.agentcfg/*`), the agent catalog (`~/.claude`, `~/.codex`, etc.), and Claude plugin reads/writes are all redirected, so your real local AI agent configs are not touched.

```sh
make sandbox              # build + launch TUI with AGENTCFG_HOME=./.sandbox
make sandbox-cli ARGS="init"
make sandbox-cli ARGS="discover"
```

Or run directly:

```sh
demo=$(mktemp -d) && AGENTCFG_HOME="$demo" agentcfg init --no-interactive
AGENTCFG_HOME="$demo" agentcfg discover
```

To exercise discover/sync with fake agent dirs, create them inside the sandbox home:

```sh
mkdir -p .sandbox/.claude/skills .sandbox/.codex
make sandbox-cli ARGS="discover"
```
