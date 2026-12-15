---
title: Fix install problems
description: Find a missing target, resolve a file conflict or refresh a stale copy.
---

## Discovery missed a directory

Run `agentcfg discover --paths`. Check whether `AGENTCFG_HOME` still points
at a test home. Discovery only lists directories that exist. For a custom path,
use [target add](../../reference/cli/agentcfg_target_add/) with the matching agent profile.

## A skill is missing from status

Check the source path in the config and look for `skills/review/SKILL.md`.
Discovery alone does not register a target. [Register it and import the skill](../../guides/discovery-and-import/).
Check whether a custom `subdirs` map excludes skills.

## Installation reports an unmanaged file

Stop and compare the target with your source. [Back up both](../../guides/discovery-and-import/)
and merge any edits you need. **Installing with `--force` replaces unmanaged files.**
Limit installation to one target with `--target`.

## Edits do not appear

Check the [install strategy](../../guides/link-vs-copy/). A copy stays unchanged
until you reinstall it. For a link, verify that the source still exists and
the agent follows symlinks. For hooks, check [registration and trust](../../guides/hooks/).
