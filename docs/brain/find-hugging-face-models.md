---
layout: default
title: Find and vet Hugging Face models
---

# Filter by deployability before comparing benchmark scores

[Back to the three-topic guide](../guide-index.md) | [Русская версия](../ru/brain/find-hugging-face-models.md)

A model page is a software and data dependency, not just a scorecard. Search for candidates that can legally and technically run in your environment, then test them on your work.

## 1. Define the deployment envelope

Write down:

- task and expected output format;
- input language and domain;
- latency, throughput, and quality thresholds;
- available CPU, GPU, memory, and disk;
- maximum model size and acceptable quantization;
- context length and prompt or chat template requirements;
- license, privacy, and geographic restrictions;
- whether gated access or custom model code is allowed.

Use Hugging Face search filters for task or `pipeline_tag`, language, library, license, model size, hardware compatibility, and gated status. Popularity and download count are discovery signals, not acceptance criteria.

## 2. Read the model card and repository

| Field | Verify |
| --- | --- |
| License | The license covers your use, distribution, and derivative work. Check for extra terms in the card or files. |
| Lineage | Base model, adapters, merges, fine-tuning method, and exact revision are identified. |
| Data | Training and evaluation datasets are named, with contamination and privacy limits where known. |
| Intended use | The task, supported languages, prohibited uses, and known failure modes match your plan. |
| Evaluation | Metrics name the dataset, split, settings, prompt format, and comparison baseline. |
| Runtime | Framework, precision, quantization, tokenizer, chat template, context limit, and minimum library versions are clear. |
| Code | Custom Python files and `trust_remote_code` requirements are understood. |
| Files | Weight format, total download size, revisions, and scan results are visible. |

If a score cannot be reproduced from the disclosed task, data, and settings, treat it as a lead rather than proof.

## 3. Download with a safety boundary

1. Prefer `safetensors` weights when available. The format avoids pickle-based arbitrary code execution, but it does not make the model or its outputs trustworthy.
2. Inspect custom code before enabling `trust_remote_code`. Pin a full commit SHA when custom code is unavoidable.
3. Pin the model revision for every reproducible build. Do not deploy from a moving branch.
4. Use the Hugging Face CLI dry-run option to review file count and download size before transfer.
5. Check repository malware and pickle scan results. A clean scan is one signal, not a complete audit.
6. Use a fine-grained token with the minimum access needed. Keep it in an approved secret store, never in source or notebook output.
7. Load unfamiliar artifacts in a sandbox without production data or credentials.

## 4. Evaluate the candidate on your task

Build a small frozen set of representative cases with known expected results. Measure task quality, schema compliance, latency, peak memory, cost, and failure behavior. Include adversarial inputs, long inputs, empty inputs, and languages you expect to support.

Record enough to repeat the result:

```text
Model repository:
Full revision SHA:
Weight and quantization format:
Runtime and hardware:
Prompt or chat template:
Evaluation set version:
Quality, latency, and memory results:
License review:
Known limits:
Owner and next review date:
```

Do not promote a model because it wins an unrelated public benchmark. Promote it when it clears your task's done conditions and operating constraints.

## Official references

- Hugging Face, [Search the Hub](https://huggingface.co/docs/huggingface_hub/guides/search)
- Hugging Face, [Model cards](https://huggingface.co/docs/hub/model-cards) and [annotated model card](https://huggingface.co/docs/hub/en/model-card-annotated)
- Hugging Face, [Evaluation results](https://huggingface.co/docs/hub/en/eval-results)
- Hugging Face, [Download files](https://huggingface.co/docs/huggingface_hub/en/guides/download)
- Hugging Face, [Safetensors](https://huggingface.co/docs/safetensors/en/index)
- Hugging Face, [Pickle scanning](https://huggingface.co/docs/hub/security-pickle) and [malware scanning](https://huggingface.co/docs/hub/main/en/security-malware)
- Hugging Face Transformers, [Custom models](https://huggingface.co/docs/transformers/en/models#custom-models)
- Hugging Face, [User access tokens](https://huggingface.co/docs/hub/security-tokens)
