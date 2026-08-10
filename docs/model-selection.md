---
layout: default
title: Model selection
---

# Pick models on work you can grade

Public leaderboards are useful signals. They cannot tell you whether a model understands your contract language, reconciles your account aliases, or follows your approval rules.

Score four dimensions:

| Dimension | Measure on your workflow |
| --- | --- |
| Quality | Task completion, factual accuracy, conflict detection, instruction following |
| Price | Total request cost, retries, tool calls, and human review time |
| Latency | Median and tail response time for the full agent run |
| Availability | Uptime, rate limits, regional access, and fallback behavior |

Use real tasks with a known answer. Blind review helps when style affects judgment. Keep the evaluation set versioned beside the Brain.

## Two routing problems

Model routing chooses among models with different capability and cost. Provider routing chooses where the same model runs, which changes price, latency, throughput, and availability.

RouteLLM frames model routing as a quality and cost decision. OpenRouter exposes provider controls for price, throughput, latency, uptime, and fallback. Treat these as different layers in your evaluation.

Do not hardcode today's winner into the knowledge architecture. Keep the Brain readable by the next model.

