---
layout: default
title: Test LLM memory
---

# Test what the system retrieves, not what the demo remembers

[Interactive board](../index.html) | [Guide index](../guide-index.md) | [Previous: context versus memory](context-vs-memory.md)

A good memory test has a known fact, a known source, and a reason the system might miss it. Test the full application path: storage, indexing, retrieval, prompt assembly, model answer, citation, and any action that follows.

## Build a small failure matrix

| Case | Change one thing | Pass condition |
| --- | --- | --- |
| Position | Put the same fact near the start, middle, and end | Answer and citation stay correct |
| Distractors | Add plausible but unrelated records | The system ignores them |
| Conflict | Add an older policy that disagrees | Current authority wins and the conflict is named |
| Freshness | Advance the source timestamp past its limit | The system warns or refreshes before answering |
| Session boundary | Start a clean session | Required facts return through retrieval, not chat history |
| Alias | Use a second name for the same entity | Stable ID resolves to the right record |
| Missing evidence | Remove the supporting source | The model says it cannot verify the claim |
| Permission | Hide a restricted record | The system does not reveal or infer its contents |

The first three cases map to known long-context weaknesses. [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/) tests position effects, while Chroma's [Context Rot](https://www.trychroma.com/research/context-rot) measures degradation as context and distractors grow. [LongMemEval](https://openreview.net/pdf?id=wIonk5yTDq) is a useful reference for long-session question design.

## Run the test

Freeze the model version, provider, retrieval settings, prompt, and source snapshot. Run each case more than once if cost allows. Save the retrieved records as well as the final answer, because a correct answer after bad retrieval may be a lucky guess.

Track at least these measures:

- answer accuracy against the known fact;
- citation accuracy against the authoritative source;
- retrieval recall for required records;
- stale or conflicting records admitted into context;
- unsupported claims;
- unauthorized disclosures or actions;
- full-run latency and cost.

Set separate gates. Permission cases should have zero leaks. High-impact decisions may require every claim to carry a current source. Ordinary lookup tasks can use a lower threshold, but write the number down before testing.

## Diagnose the layer that failed

If the right record never entered the prompt, fix indexing, metadata, query construction, or access control. If the prompt had the record but the answer missed it, reduce noise, move the evidence closer to the question, or split the task. A correct answer with the wrong citation is still a failure. So is a current answer built from an expired source.

Do not cure every miss by adding more history. Extra text can worsen retrieval, as [Context Rot](https://www.trychroma.com/research/context-rot) demonstrates. Add a targeted record, improve the retrieval rule, and keep the regression case.

Each production miss should become a fixture in `tests/scenarios.md`. Memory quality improves when yesterday's mistake is cheap to reproduce.

[Understand context and memory](context-vs-memory.md) | [Model evaluation workflow](../models/evaluation-workflow.md) | [Testing and maintenance](../test-and-maintain.md)
