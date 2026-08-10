---
layout: default
title: Models, Memory, and the AI Brain
---

# Three questions, one operating system

[Open the interactive board](index.html) | [Русская версия](ru/guide-index.md)

The source Excalidraw asks three separate questions. Each one deserves its own path.

## 1. How should we choose a model?

No leaderboard can choose a model for your workflow. Use public rankings to build a shortlist, then score the finalists on work with known answers, a fixed budget, and an explicit latency limit.

- [Model selection guide](models/index.md)
- [How to compare public signals](models/evidence-sources.md)
- [Run a task-specific evaluation](models/evaluation-workflow.md)

## 2. How much does an LLM remember?

A context window is temporary working context. Long inputs, buried facts, stale records, and contradictions can reduce recall even when every token technically fits.

- [Why agents lose the thread](why-agents-forget.md)
- [Context window versus durable memory](memory/context-vs-memory.md)
- [Test memory failure modes](memory/test-memory.md)

## 3. Why and how should we build an AI Brain?

Keep the durable layer outside the model. Map authoritative sources, preserve decisions, retrieve a focused slice for the task, and give agents bounded tools plus a measurable result.

- [Start with the five-layer architecture](architecture.md)
- [Agent, subagent, skill, plugin, connector, and tool](brain/glossary.md)
- [Where the parts live](brain/component-map.md)
- [Find and vet GitHub repositories](brain/find-github-repositories.md)
- [Find and vet Hugging Face models](brain/find-hugging-face-models.md)
- [Connect external services](brain/connect-services.md)
- [Build the first workflow](build-in-30-minutes.md)

## Downloads

- [Original memory playbook PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pptx)
- [Original memory playbook PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pdf)
- [Complete three-topic PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain.pptx)
- [Complete three-topic PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain.pdf)
- [Russian PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain-ru.pptx)
- [Russian PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain-ru.pdf)

The examples use fictional data. Keep real company records in a private system with access controls.
