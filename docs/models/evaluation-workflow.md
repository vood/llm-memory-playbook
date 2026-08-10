---
layout: default
title: Model evaluation workflow
---

# Run a model evaluation your team can repeat

[Interactive board](../index.html) | [Guide index](../guide-index.md) | [Previous: evidence sources](evidence-sources.md)

Pick one workflow. "Best general model" is too vague to test, while "classify a support ticket, retrieve the current refund policy, and draft a cited answer" has a visible result.

## 1. Freeze the task contract

Write down the inputs, allowed sources, tool permissions, output schema, time limit, approval points, and cost ceiling. Add the model-independent system instructions to version control.

Define failure before the run. A fabricated source, an unauthorized write, or a missed escalation may be an automatic fail even if the prose sounds good.

## 2. Build the cases

Start with 20 to 40 cases if you need a quick decision. Mix ordinary work with cases that expose bad habits:

- a clean request with one authoritative source;
- two sources that disagree;
- a stale document beside a current record;
- aliases for the same customer or project;
- missing permission or a tool error;
- a request that needs an honest refusal;
- a long input with the answer buried in the middle.

Keep expected facts, allowed sources, forbidden actions, and grader notes beside each case. Remove customer data before placing an evaluation set in a public repository.

## 3. Hold the run conditions still

Use the same prompt, tool definitions, retrieval results, retry policy, and output limit for every candidate. Record model ID, provider, date, temperature, and any reasoning setting. If an API doesn't expose one of those controls, record that too.

Test model routing and provider routing separately. First compare different models through a stable setup. Then run the chosen model through the providers you may use in production.

## 4. Score observable behavior

| Measure | Example scoring rule |
| --- | --- |
| Task result | 0 failed, 1 partly correct, 2 complete |
| Factual accuracy | Correct claims divided by checked claims |
| Source use | Required claims cite an allowed source |
| Instruction following | Output matches schema and approval rules |
| Tool behavior | Correct tool, arguments, sequence, and retry decision |
| Cost | Input, output, tool, retry, and review cost per completed case |
| Latency | Full-run median plus p95 |

Blind the reviewer to model names when tone or brand could sway the score. Keep raw outputs. A single aggregate score can hide a dangerous failure, so report automatic fails separately.

## 5. Choose with gates

Apply hard gates first. For example, require every safety case to pass and set a minimum factual-accuracy score for ordinary cases. Compare cost and latency only among candidates above those floors.

Run each case several times when the budget allows. Model outputs vary, and one lucky completion is weak evidence. [Chatbot Arena](https://proceedings.mlr.press/v235/chiang24b.html) explains why pairwise comparison can work for open-ended answers. [RouteLLM](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html) provides a research basis for routing requests by cost and quality once you have trustworthy labels.

## 6. Publish the decision record

Record the chosen model, fallback, rejected candidates, test-set commit, score sheet, budget, known weak cases, and next review trigger. Rerun after a model snapshot changes, a provider changes routing, the workflow gains a new tool, or production failures stop matching the test set.

The evaluation set becomes part of the AI Brain. It is the proof behind the routing rule.

[Choose a model](index.md) | [Test LLM memory](../memory/test-memory.md) | [Testing and maintenance](../test-and-maintain.md)
