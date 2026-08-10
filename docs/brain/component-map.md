---
layout: default
title: AI Brain component map
---

# Put reusable instructions near the work, and secrets outside Git

[Back to the three-topic guide](../guide-index.md) | [Русская версия](../ru/brain/component-map.md)

There is no single "AI Brain folder." The Brain is a governed path from sources to evidence to task context. Some configuration belongs in a repository, some applies to one user, and sensitive values belong in a secret store.

## Where each component lives

| Component | Project scope | User scope | Keep in Git? |
| --- | --- | --- | --- |
| Skill | `.agents/skills/<name>/SKILL.md` plus its resources and scripts | `~/.agents/skills/<name>/SKILL.md` | Yes, for reviewed project skills. |
| Custom subagent | `.codex/agents/<name>.toml` | `~/.codex/agents/<name>.toml` | Yes, if it contains no secrets or private data. |
| Plugin | Plugin root with `.codex-plugin/plugin.json`; skills usually live under `skills/` | Installed by the host application | Yes, for source and manifest. Never include credentials. |
| MCP server configuration | `.codex/config.toml` | `~/.codex/config.toml` | Only non-secret project configuration. |
| Model choice | Runtime, agent, or routing configuration | User defaults when appropriate | Yes, if the choice and fallback policy are not sensitive. |
| Tools | Built in, supplied by a plugin, or exposed by an MCP server | Depends on the provider | Store schemas and source; keep credentials elsewhere. |
| Knowledge base | Governed document store, database, search index, or graph | A local store only for personal knowledge | Usually no. Keep private evidence in the controlled system. |
| Plan, goal, done condition | Task record, issue, workflow state, or run artifact | Personal task system for personal work | Store according to the task's visibility. |
| Secrets | Secret manager, platform credential store, or environment variable | Operating-system keychain or approved local secret store | **Never.** |

Use project scope when a team should review and reproduce the behavior. Use user scope for personal defaults that should follow one operator across repositories.

## Dependency map

```text
source systems
      |
      v
authoritative evidence ---> knowledge base
                                |
                                v
                         focused task context
                                |
goal + plan + done condition --> agent --> model
                                |  \
                                |   --> subagent
                                v
                              skill
                                |
                                v
                              tools
                                |
                   plugin / connector / MCP server
                                |
                                v
                         external services
```

The dependency arrows are also debugging order. If an answer is wrong, check source authority and retrieval before replacing the model. If an action failed, check the tool schema, connector permission, and done condition before rewriting the whole agent.

## A small repository layout

```text
project/
  .agents/
    skills/
      renewal-brief/
        SKILL.md
        references/
  .codex/
    agents/
      usage-auditor.toml
    config.toml
  docs/
    source-map.md
    agent-contract.md
  tests/
    renewal-cases.jsonl
```

This repository can describe where CRM facts come from and how to test the workflow. It should not contain exported customer records, access tokens, private model inputs, or production logs.

## Review before sharing

- Confirm each committed skill and agent file is safe for the repository's audience.
- Replace live examples with fictional or anonymized data.
- Scan history as well as the current tree for credentials.
- Document required environment variable names without publishing their values.
- Separate read permissions from write permissions.
- Give each knowledge field an owner, source, and freshness rule.

## Official references

- OpenAI, [Build skills](https://learn.chatgpt.com/docs/build-skills)
- OpenAI, [Build plugins](https://learn.chatgpt.com/docs/build-plugins)
- OpenAI, [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- OpenAI, [Connect MCP servers](https://learn.chatgpt.com/docs/extend/mcp)
- GitHub, [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
