---
layout: default
title: Model evidence sources
---

# Read model comparisons without fooling yourself

[Interactive board](../index.html) | [Guide index](../guide-index.md) | [Previous: choose a model](index.md)

Every comparison answers a narrower question than its headline suggests. Before trusting a score, check the task, grader, model version, date, sampling settings, tool access, and number of attempts.

## What each source tells you

Provider documentation is the source for API behavior. Read it for supported inputs, output controls, context limits, tool calls, retention terms, and regional availability. Verify the exact model ID. A family name can cover snapshots with different behavior.

[Chatbot Arena](https://proceedings.mlr.press/v235/chiang24b.html) uses pairwise human preference to compare model answers. Its public [agent leaderboard](https://arena.ai/leaderboard/agent) extends comparison to agent work. Preference is informative for open-ended responses, though a popular answer can still violate your source or permission rules.

[Artificial Analysis](https://artificialanalysis.ai/models) puts intelligence, price, output speed, and latency measures in one place. Use it to find tradeoffs worth testing. Keep the benchmark version and measurement date with your note because providers and model snapshots move.

[OpenRouter rankings](https://openrouter.ai/rankings) help you see marketplace activity across a large catalog. Its [provider routing documentation](https://openrouter.ai/docs/guides/routing/provider-selection) covers price, throughput, latency, uptime, data policy, and fallback controls for hosts serving the same model.

[Hugging Face model cards](https://huggingface.co/docs/hub/model-cards) are the first stop for an open model. Check the license, base model, quantization, intended use, evaluation method, hardware needs, and files in the repository. Treat a card with no reproducible evaluation or unclear license as an experiment, not a production candidate.

Research papers help with method. [RouteLLM](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html) tests learned routing between stronger and cheaper models. [Personalized Benchmarking](https://aclanthology.org/2026.findings-acl.31/) asks a more local question: which model performs well for a specific user's distribution of work?

## A short evidence note

For every candidate, capture this before running your own tests:

| Field | Record |
| --- | --- |
| Candidate | Exact provider and model ID |
| Checked on | Calendar date |
| Hard constraints | Pass or fail for license, data policy, tools, region, and budget |
| Public signal | Source URL, what it measured, and what it did not measure |
| Reason to test | One sentence tied to the workflow |

Do not average unrelated leaderboard ranks. A coding score, a human style preference, and tokens per second have different units. Use them to form a shortlist, then move to task-level evidence.

## Fast credibility checks

- Can you identify the exact model snapshot and provider?
- Does the source describe its dataset and grader?
- Were tools enabled, and do they match your setup?
- Is the price based on list rates or a measured full run?
- Does the model card name a license and the base model?
- Can another person reproduce the comparison?

If two public sources conflict, keep both observations. The conflict belongs in the evaluation plan.

[Run a task-specific evaluation](evaluation-workflow.md) | [Model selection overview](index.md) | [Research references](../references.md)
