---
title: Using the tools together
description: Check which skills Agentctl will copy into an Agentsbx workspace.
---

Agentcfg manages local files on its own. [Agentsbx](https://jorgenosberg.github.io/agentsbx/getting-started/quick-start/#create-the-profile)
can create and list isolated workspaces without Agentctl.
[Agentctl](https://jorgenosberg.github.io/agentctl/guides/together/#refresh-skills) manages sessions in those
workspaces from a desktop app or CLI. It uses Agentsbx for creation and Agentcfg for skills.

## Review skills before creating a workspace

After the [quick start](../../getting-started/quick-start/), configure your real
`claude` or `codex` target. Check the same data Agentctl reads.

```sh
agentcfg status --json
```

Agentctl selects enabled skills for the workspace's agent target.
Read each skill's instructions and scripts. Check hidden files for private data.
Agentctl copies the entire skill directory into the sandbox, including hidden
files. Links that point outside the skill are rejected.

## Choose a workspace

With Agentsbx installed, check available profiles and existing workspaces.

```sh
agentsbx profiles
agentsbx ls
```

For example, imagine profile `demo`, repository `octocat/hello-world` and branch
`docs/example`. **Before creating a sandbox or granting write access, switch
to a test repository you own.** Use your own profile and branch.

Agentctl copies skills on creation. For an existing workspace, check the agent
and repository in the workspace menu first. **Copy skills replaces previously
synced copies and removes those you disabled.** Save any sandbox edits before
choosing it. Skills created independently in the workspace stay in place.
