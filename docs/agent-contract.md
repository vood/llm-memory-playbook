---
layout: default
title: Agent operating contract
---

# Tell the agent how to retrieve, answer, and stop

An `AGENTS.md` file is an operating contract. It should be short enough that the agent reads it on every run.

Before answering, the agent should:

1. Read `data/overview.md`.
2. Check `data/source-manifest.yml` for field-level authority.
3. Resolve aliases through `data/registries/`.
4. Prefer current direct evidence over an undated summary.
5. Keep material conflicts visible.
6. Include an as-of date and exact repository paths.
7. Label inference as inference.
8. Respect the requester's visibility level.
9. Stop before any action that lacks its required approval.

## Answer contract

Every material answer should state:

```text
Answer
Evidence
As-of date
Confidence
Conflicts or missing information
Recommended next action
```

## Bound the job

![An AI knowledge manager delegates sales, marketing, and engineering work to separate agents](assets/diagrams/delegate-agents.png)

A sales agent and an engineering agent need different sources, permissions, and measures of success. Give them separate contracts. Share the durable Brain, then retrieve the slice each job needs.

Anthropic's agent guidance makes the same structural distinction. The language model, retrieval, tools, and memory are separate parts. Added agency costs time and money, so start with the smallest structure that completes the workflow.

