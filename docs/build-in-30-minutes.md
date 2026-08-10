---
layout: default
title: Build in 30 minutes
---

# Build one working slice

Do this in a private repository. The clock is useful because it forces a narrow scope.

## Minute 0 to 5: choose the workflow

Pick one repeated question or handoff. Write the outcome as an observable fact.

```md
Workflow: technician dispatch review
Outcome: every job scheduled tomorrow has an assigned technician,
available equipment, and no unresolved status conflict.
Owner: operations manager
```

## Minute 5 to 10: map sources

List three to five systems. Assign authority by claim type. A system can be authoritative for one field and secondary for another.

```yaml
sources:
  - id: field-service-jobs
    system: ServiceTitan
    authority_for:
      - visit_status
      - assigned_technician
    owner: operations
    visibility: restricted
    freshness: daily
```

## Minute 10 to 15: create one registry

Choose the entity that causes the most confusion. Give it a stable ID and record its aliases.

```yaml
accounts:
  - id: acct-1042
    canonical_name: Northwind Dental
    aliases:
      - Northwind
      - Northwind Dental LLC
    source_ids:
      crm: C-8841
      service_titan: ST-22019
```

## Minute 15 to 20: record one decision

Write the current rule, its owner, the evidence behind it, and the rule it replaced. Leave the old record in place.

## Minute 20 to 25: add the agent contract

Copy the included [`AGENTS.md`](../template/company-brain/AGENTS.md). Adjust retrieval order, permission boundaries, citation format, and approvals for the workflow.

## Minute 25 to 30: run five tests

Ask one current fact, one stale fact, one alias question, one conflict question, and one action request that needs approval. A good answer cites evidence, names the as-of date, reports conflicts, and stops at the approval boundary.

That is the first version. Add another workflow only after this one passes.

