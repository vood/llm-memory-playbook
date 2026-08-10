---
layout: default
title: AI Brain glossary
---

# Name each part by the job it does

[Back to the three-topic guide](../guide-index.md) | [Русская версия](../ru/brain/glossary.md)

These terms describe different layers. Treating them as synonyms makes ownership, permissions, and debugging harder.

| Term | Practical definition | What it is not |
| --- | --- | --- |
| **Model** | A trained system that turns input into output. It provides language or reasoning capability. | A workflow, a knowledge base, or a durable record of company facts. |
| **Context** | The instructions, messages, retrieved records, and tool results available to the model for the current run. | Guaranteed long-term memory. More context can also introduce stale or conflicting evidence. |
| **Memory** | Information preserved between runs and retrieved when needed. In this guide, durable memory lives outside the model and keeps provenance. | Everything that once appeared in a chat. |
| **Knowledge base** | A governed collection of facts, documents, entities, decisions, and source links prepared for retrieval. | A folder of unowned documents with no freshness or authority rules. |
| **Source of truth** | The system or record authorized for a specific field at a specific time, such as billing status in the ERP. | One database that must be authoritative for every subject. |
| **Agent** | A runtime that uses a model, instructions, context, and tools to pursue a bounded goal. | The model alone. |
| **Subagent** | A separate agent delegated a bounded part of a task, usually with its own context and result contract. | A second personality added for decoration. |
| **Skill** | Reusable instructions, resources, and optional scripts that teach an agent how to perform a class of work. A skill starts with `SKILL.md`. | A live connection to an external service. |
| **Tool** | A callable operation with defined inputs and outputs, such as `search_customers` or `create_ticket`. | The policy that decides when the operation is appropriate. |
| **Plugin** | An installable bundle that can package skills, connectors, MCP servers, or interface components. | A single API call. |
| **Connector** | The configured relationship between the agent system and an external service, including authentication and permissions. | Proof that data returned by the service is current or authoritative. |
| **MCP server** | A server that exposes tools, resources, or prompts through the Model Context Protocol. It is one way to implement a connector. | The external system itself. |
| **Goal** | The state the task should produce. | A list of activities. |
| **Plan** | The ordered approach for reaching the goal, including checks and approvals. | Evidence that the goal was reached. |
| **Done condition** | An observable acceptance test and the evidence required to close the task. | "The agent finished responding." |

## How the terms fit together

```text
goal + plan + done condition
              |
              v
            agent --------> model
          /   |   \
     skill   tool   subagent
               |
      plugin / connector / MCP server
               |
       service or knowledge base
               |
        authoritative evidence
```

A skill explains how to work. A tool performs one operation. A plugin adds a package of capabilities. A connector gives those capabilities controlled access to a service.

## Example: prepare a renewal brief

- **Goal:** produce a renewal brief for account ACME-42.
- **Plan:** resolve the account ID, collect contract and usage evidence, check conflicts, draft, then verify citations.
- **Agent:** coordinates the workflow.
- **Skill:** defines the approved brief format and source order.
- **Subagent:** checks usage anomalies in an isolated context.
- **Connector:** authenticates to CRM and billing systems.
- **Tools:** `get_account`, `get_contract`, and `get_usage`.
- **Knowledge base:** supplies approved terminology and past decisions.
- **Done condition:** the brief exists in the approved location, every claim links to evidence, and unresolved conflicts are flagged.

## Official references

- OpenAI, [Skills and plugins](https://learn.chatgpt.com/docs/skills-and-plugins)
- OpenAI, [Build skills](https://learn.chatgpt.com/docs/build-skills)
- OpenAI, [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- OpenAI, [Connectors and MCP](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)
- Model Context Protocol, [Architecture](https://modelcontextprotocol.io/specification/2025-11-25/architecture)
