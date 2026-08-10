---
layout: default
title: LLM Memory Playbook
---

# Give agents a memory they can inspect

An AI agent works from a temporary context window. Your company runs on years of decisions, changing records, local language, exceptions, and permissions. Packing all of that into one prompt does not create reliable memory.

This guide shows a smaller system. Keep evidence in its source system. Maintain a portable map of authority, entities, decisions, and workflows. Pull focused context into the agent only when a task needs it.

![An AI knowledge manager compacts and files context by function](assets/diagrams/organized-context.png)

## The method

1. Pick one recurring workflow.
2. Map the source systems and name the authority for each claim type.
3. Add stable IDs, aliases, dates, owners, and visibility.
4. Record decisions without erasing the history they replaced.
5. Give the agent a retrieval order and an answer contract.
6. Define the plan, goal, approvals, and proof of completion.
7. Test stale, conflicting, aliased, and restricted cases.

## Guide map

| Read | Use it for |
| --- | --- |
| [Start here](start-here.md) | Decide whether you need a Brain and what to build first |
| [Why agents lose the thread](why-agents-forget.md) | Understand long-context failure without treating a model like a person |
| [Five-layer architecture](architecture.md) | Separate evidence, knowledge, decisions, agents, and tasks |
| [Build in 30 minutes](build-in-30-minutes.md) | Produce a small working version |
| [Source authority](source-authority.md) | Track provenance, freshness, ownership, and conflicts |
| [Agent contract](agent-contract.md) | Set retrieval, permission, citation, and escalation rules |
| [Plans and goals](plans-goals.md) | Turn a request into observable proof of completion |
| [Test and maintain](test-and-maintain.md) | Catch stale links, bad aliases, conflicts, and unsafe actions |
| [Model selection](model-selection.md) | Compare quality, price, latency, and availability on real work |

## Download the presentation

- [Editable PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pptx)
- [PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pdf)

The examples use fictional data. Keep real company records in a private system with access controls.

