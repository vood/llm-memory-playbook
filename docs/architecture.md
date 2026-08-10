---
layout: default
title: Five-layer architecture
---

# Keep durable knowledge separate from replaceable agents

Models, providers, and agent tools will change. Your source map, entity IDs, decision history, and workflows should survive the swap.

![Agent inputs include instructions, a plan, a goal, a knowledge base, an LLM, and tools](assets/diagrams/agent-anatomy.png)

## 1. Evidence

Evidence is the original material: a CRM record, ERP status, signed agreement, call note, spreadsheet row, analytics query, or public web page. Preserve its source URI, owner, observation date, and visibility.

## 2. Knowledge

Knowledge makes evidence findable. Add stable IDs, aliases, short supported summaries, relationships, and freshness expectations. Keep every summary traceable to evidence.

## 3. Decisions

A decision record says what changed, who approved it, when it took effect, why it was chosen, and which older rule it replaced. Strategy belongs here when it changes how agents choose.

## 4. Agents

Agent instructions define retrieval order, allowed tools, permission checks, citation format, conflict handling, and escalation. Separate agents by bounded function when their data, approvals, or success measures differ.

## 5. Tasks

Each task has an objective, a plan, constraints, required approvals, and observable proof of completion. “Research flights” is activity. “A confirmed itinerary appears in the approved booking account” is an outcome.

## Data flow

```text
source systems
      |
      v
evidence -> metadata and entities -> decisions and workflows
                                      |
                                      v
                              focused retrieval
                                      |
                                      v
                            bounded agent context
                                      |
                                      v
                         action plus proof of completion
```

Keep the arrow back to evidence. If a person cannot trace an answer to the source, the Brain has turned into another rumor layer.

