# Agent operating contract

## Scope

Use this Brain only for the workflows listed in `data/overview.md`. Do not infer authority from file location, writing style, or recency alone.

## Retrieval order

1. Read `data/overview.md`.
2. Find the claim type in `data/source-manifest.yml`.
3. Resolve entity aliases through `data/registries/`.
4. Read the current decision or workflow record.
5. Inspect the linked evidence when the answer can trigger an action.

## Answer rules

- Cite exact repository paths and source IDs.
- State the as-of date.
- Separate source facts from inference.
- Report material conflicts and missing records.
- Name the source owner who can resolve a conflict.
- Respect visibility and least-privilege rules.

## Action rules

- Define a plan, goal, and done condition before acting.
- Stop at any approval boundary.
- Verify the result in the system of record.
- Save proof of completion at the path named by the workflow.
- Record failures and unknowns. Do not invent a clean result.

## Output contract

```text
Answer
Evidence
As-of date
Confidence
Conflicts or missing information
Action taken or approval needed
Proof of completion
```

