---
layout: default
title: Context window versus memory
---

# A context window is temporary working space

[Interactive board](../index.html) | [Guide index](../guide-index.md) | [Next: test memory](test-memory.md)

How much does an LLM remember? There is no honest percentage. A model can read up to its context limit during one inference, yet usable recall depends on length, position, noise, contradictions, and the task. After that context is gone, the base model has no record of your meeting, customer, or decision.

Applications can create continuity by saving conversation turns, summaries, files, or database records and sending some of them back on the next request. That persistence belongs to the application. It is external memory, not a new fact stored in the model weights.

## Four different things people call memory

| Layer | What persists | What can go wrong |
| --- | --- | --- |
| Model parameters | Patterns learned before deployment | They do not absorb your private session as durable company knowledge |
| Current context | Tokens supplied for this inference | Relevant facts get buried, crowded out, or contradicted |
| Conversation store | Turns or summaries saved by an application | Truncation and summary errors can remove needed detail |
| Company AI Brain | Versioned sources, entities, decisions, retrieval rules, and tests | Stale records or bad authority rules feed the wrong context |

Research puts boundaries around the problem. [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/) found that models can use relevant facts less reliably when those facts sit in the middle of long input. Chroma's [Context Rot](https://www.trychroma.com/research/context-rot) held task complexity steady across 18 models and found performance generally declined as context grew, with distractors making the drop worse. [LongMemEval](https://openreview.net/pdf?id=wIonk5yTDq) evaluates information use across long interactions and reports gains from an explicit indexing, retrieval, and reading pipeline.

So a published context limit answers only one question: how many tokens the API accepts. It does not promise perfect retrieval across those tokens.

## What to put in the prompt

Give the model the smallest slice that can support the decision:

1. the current task and measurable result;
2. the authoritative records for the claims it must make;
3. the entity aliases or IDs needed to join those records;
4. current decisions, constraints, and unresolved conflicts;
5. tool instructions and permission boundaries.

Link back to provenance. A summary without a source ID is hard to audit and easy to keep after it has expired.

## What stays outside

Keep raw history, superseded policies, large exports, and unrelated project notes in their source systems. Retrieve them when the task calls for them. Anthropic's [context engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes context as a finite resource and recommends curating what an agent sees during a run.

The practical split is simple. Use the context window to think now. Use the AI Brain to remember what the company has decided.

[Test memory failure modes](test-memory.md) | [Why agents lose the thread](../why-agents-forget.md) | [Build the AI Brain](../architecture.md)
