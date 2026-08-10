# LLM Memory Playbook

A filesystem-first guide for giving AI agents durable, source-backed company context.

An agent can read every document you give it and still miss the line that matters. Long inputs, distractors, stale facts, and contradictions all reduce retrieval quality. Once an agent can act, a fuzzy answer can become a bad update, an incorrect handoff, or a purchase made on old information.

This playbook turns a working Excalidraw board into a public system you can test. The core idea is simple. Keep company knowledge outside the model, record where truth lives, retrieve only the context needed for the task, and define proof of completion before the agent acts.

![Presentation overview](deck/montage.png)

[Read the public guide](https://vood.github.io/llm-memory-playbook/).

## What the Brain contains

The Brain is a small, inspectable map of:

- authoritative source systems;
- stable entity IDs and aliases;
- decisions, owners, dates, and reasons;
- freshness rules and unresolved conflicts;
- agent instructions and permission boundaries;
- plans, goals, and observable done conditions.

CRM, ERP, Drive, analytics, email, and project tools keep their own data. The Brain points to those systems and records how an agent should interpret them.

## Five layers

| Layer | What belongs there | Test question |
| --- | --- | --- |
| Evidence | Documents, exports, notes, tables, links | Can a person inspect the original source? |
| Knowledge | Entities, aliases, summaries, metadata | Can the agent find the right item without reading everything? |
| Decisions | Choices, owners, dates, reasons, superseded records | Can the agent explain why the current rule exists? |
| Agents | Retrieval order, permissions, tools, answer contract | Does each agent have a bounded job? |
| Tasks | Plan, goal, constraints, approvals, proof of completion | Can a reviewer tell whether the work is done? |

## Start in ten minutes

1. Copy [`template/company-brain`](template/company-brain) into a private repository.
2. Pick one recurring workflow. Skip the rest for now.
3. List three to five source systems in `data/source-manifest.yml`.
4. Name the authoritative source for each claim type.
5. Add one entity registry and one decision record.
6. Run the tests in `tests/scenarios.md`.

The first useful version should fit in a folder that a teammate can inspect before lunch.

## Read the guide

- [Start here](docs/start-here.md)
- [Why agents lose the thread](docs/why-agents-forget.md)
- [Five-layer architecture](docs/architecture.md)
- [Build the first version in 30 minutes](docs/build-in-30-minutes.md)
- [Source authority and freshness](docs/source-authority.md)
- [Agent operating contract](docs/agent-contract.md)
- [Plans, goals, and done conditions](docs/plans-goals.md)
- [Testing and maintenance](docs/test-and-maintain.md)
- [Model selection](docs/model-selection.md)
- [Research references](docs/references.md)

## Presentation

The editable PowerPoint deck lives at [`deck/llm-memory-playbook.pptx`](deck/llm-memory-playbook.pptx). A PDF copy and rendered slide images are included for quick review.

## Example

The [`examples/fictitious-hvac-company`](examples/fictitious-hvac-company) folder shows how a field-service company can reconcile ServiceTitan status, spreadsheet exception notes, CRM identity, and ClickHouse analytics without pretending every system agrees.

## Six operating rules

1. Keep the Brain small enough for a person to inspect.
2. Store provenance with every material claim.
3. Preserve conflicts until an owner resolves them.
4. Separate durable knowledge from replaceable models and agents.
5. Give every action a measurable completion condition.
6. Review the architecture every three to six months.

## Public repo warning

This repository uses fictional examples. Do not commit CRM exports, customer records, call notes, employee data, credentials, private links, or internal screenshots to a public Brain. Read [the publishing checklist](docs/publishing-safely.md) before changing repository visibility.

## Project status

Version 1.0 is an educational playbook. It does not ship a hosted memory service or replace access control in source systems.
