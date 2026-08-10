---
layout: default
title: Why agents lose the thread
---

# A large context window is temporary working space

LLMs do not forget in the human sense. They lack durable episodic memory unless the application supplies it. Their retrieval and reasoning also weaken when the input grows longer, noisier, or contradictory.

Chroma tested 18 models while holding task complexity steady. Performance generally fell as input length rose, and distractors made the decline worse. Liu and colleagues found a related position effect. Models handled evidence near the beginning or end of a long input better than evidence buried in the middle. LongMemEval measured a drop across sustained interactions and improved results with an explicit indexing, retrieval, and reading pipeline.

![Departments keep filling AI memory until old context falls out](assets/diagrams/context-overload.png)

## What goes wrong inside a company

Sales says “account.” Finance says “customer.” Operations tracks a property and a job. Support refers to a ticket. The same company can have four names across those systems. Dates drift. A policy in Drive may conflict with the process someone copied into Notion six months ago.

Dumping all of it into the prompt leaves the model to infer source authority, temporal order, and identity. It may get the inference right. That is not a control system.

The fix has two parts:

1. Maintain an external record of sources, entities, decisions, and time.
2. Retrieve a small task-specific slice into working context.

For the underlying research, see [References](references.md).

