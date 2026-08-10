---
layout: default
title: Choose a model
---

# Choose a model on work you can score

[Interactive board](../index.html) | [Guide index](../guide-index.md) | [Next: compare evidence sources](evidence-sources.md)

A leaderboard can tell you which models deserve a test. It cannot choose the model for your workflow. Your data, tools, permission rules, answer format, and tolerance for delay all change the result.

Start with a written task contract. Name the input, allowed tools, expected output, time limit, quality floor, and maximum cost. Then use public evidence to make a shortlist of two to five candidates.

## Build the shortlist

Use more than one kind of signal:

| Signal | What it helps with | What it misses |
| --- | --- | --- |
| Provider documentation | API behavior, context limit, structured output, tool support, regions | Comparative quality on your task |
| [Arena](https://arena.ai/leaderboard/agent) | Human preference and public agent comparisons | Your private data and approval rules |
| [Artificial Analysis](https://artificialanalysis.ai/models) | Independent comparisons of quality, speed, and price | Your prompt, tools, and failure cost |
| [OpenRouter rankings](https://openrouter.ai/rankings) | Marketplace usage and a broad model catalog | Whether popularity maps to your workflow |
| [Hugging Face model cards](https://huggingface.co/docs/hub/model-cards) | License, intended use, training notes, and published evaluations for open models | A controlled comparison with hosted APIs |

Public tests disagree because they measure different work. That is useful. Agreement across unrelated sources is a stronger reason to test a model, while disagreement tells you where your own evaluation needs more cases.

## Decide in this order

1. Remove models that fail hard constraints such as data residency, license, tool calling, context size, or budget.
2. Run the remaining models on the same versioned evaluation set.
3. Keep only candidates that pass the quality and safety floors.
4. Among the models that pass, compare full-run cost, median latency, tail latency, and provider availability.
5. Record a default, a cheaper route, and a fallback. Give each route a reason and a review date.

Separate model choice from provider choice. The same model can behave differently across hosts because throughput, rate limits, fallbacks, and data policies differ. [OpenRouter documents provider routing controls](https://openrouter.ai/docs/guides/routing/provider-selection), while [RouteLLM](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html) studies routing between models with different cost and quality.

## Keep the decision replaceable

Store the test set, raw outputs, grader notes, model identifier, provider, settings, date, and final choice in the repository. Do not write agent instructions around a model's personality. Write them around observable behavior.

Models change. Your task contract should not.

[Compare evidence sources](evidence-sources.md) | [Run an evaluation](evaluation-workflow.md) | [Understand context and memory](../memory/context-vs-memory.md)
