# Models, Memory, and the AI Brain

[Open the interactive board](https://vood.github.io/llm-memory-playbook/) | [Русская версия](README.ru.md)

The source Excalidraw contains three topics:

1. How to choose a model using several evidence sources, including OpenRouter.
2. How much an LLM remembers, and why long context still loses important facts.
3. Why and how to build an AI Brain around replaceable models and agents.

The public site turns those topics into a Miro-like knowledge map. Pan and zoom the canvas, search in English or Russian, click any note for an explanation, or switch to the accessible text index.

![Overview of the English presentation](deck/montage-overview-en.png)

## 1. Choose a model

There is no universal best model. Quality, cost, latency, availability, privacy, modality support, and tool reliability create different tradeoffs. Public rankings help build a shortlist; a task-specific evaluation makes the decision.

- [Model selection guide](docs/models/index.md)
- [Compare OpenRouter, benchmarks, Arena, provider facts, and internal evaluations](docs/models/evidence-sources.md)
- [Run a repeatable evaluation on your work](docs/models/evaluation-workflow.md)

## 2. Understand LLM memory

A context window is temporary working context, not durable company memory. Facts can technically fit and still be missed because of length, position, distractors, contradictions, or stale records.

- [Why agents lose the thread](docs/why-agents-forget.md)
- [Context versus durable memory](docs/memory/context-vs-memory.md)
- [Test memory failure modes](docs/memory/test-memory.md)

## 3. Build an AI Brain

The Brain keeps durable knowledge outside the model. It maps authoritative sources, stable identities, decisions, permissions, retrieval rules, workflows, and tests. Models and agents can change without rebuilding that knowledge from scratch.

- [Start with the architecture](docs/architecture.md)
- [Agent, subagent, skill, tool, plugin, connector, and MCP](docs/brain/glossary.md)
- [Where each component lives](docs/brain/component-map.md)
- [Find and vet GitHub repositories](docs/brain/find-github-repositories.md)
- [Find and vet Hugging Face models](docs/brain/find-hugging-face-models.md)
- [Connect external services safely](docs/brain/connect-services.md)
- [Build the first useful workflow](docs/build-in-30-minutes.md)

## Presentations

| Deck | PowerPoint | PDF | Preview |
| --- | --- | --- | --- |
| Complete three-topic overview | [PPTX](deck/models-memory-brain.pptx) | [PDF](deck/models-memory-brain.pdf) | [Montage](deck/montage-overview-en.png) |
| Полный обзор на русском | [PPTX](deck/models-memory-brain-ru.pptx) | [PDF](deck/models-memory-brain-ru.pdf) | [Montage](deck/montage-overview-ru.png) |
| Memory and AI Brain deep dive | [PPTX](deck/llm-memory-playbook.pptx) | [PDF](deck/llm-memory-playbook.pdf) | [Montage](deck/montage.png) |

## Try the file-based Brain

1. Copy [`template/company-brain`](template/company-brain) into a private repository.
2. Choose one recurring workflow with a visible outcome.
3. List three to five source systems in `data/source-manifest.yml`.
4. Name the authoritative source for each claim type.
5. Add one entity registry, one decision record, and one done condition.
6. Run the cases in `tests/scenarios.md`.

The [`examples/fictitious-hvac-company`](examples/fictitious-hvac-company) folder shows a fictional reconciliation workflow across ServiceTitan, spreadsheet exceptions, CRM identity, and analytics.

## Public repository warning

All examples are fictional. Do not commit CRM exports, customer records, call notes, employee data, credentials, private links, or internal screenshots to a public Brain. Review the [publishing checklist](docs/publishing-safely.md) before changing repository visibility.

This is an educational playbook, not a hosted memory service or a replacement for access controls in source systems.
