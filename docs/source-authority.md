---
layout: default
title: Source authority and freshness
---

# Record who gets to say what is true

Source authority is field-specific. ServiceTitan might own visit status. A spreadsheet might own the exception note. Finance might own booked revenue. The newest timestamp does not settle that hierarchy by itself.

Use a source manifest:

```yaml
sources:
  - id: field-service-jobs
    system: ServiceTitan
    authority_for:
      - technician_visit_status
      - installation_status
    owner: operations
    visibility: restricted
    observed_at: 2026-08-10
    freshness_expectation: daily
    status: active

  - id: ops-exceptions
    system: Google Sheets
    authority_for:
      - manual_exception_note
    not_authoritative_for:
      - installation_status
    owner: operations
    visibility: internal
    observed_at: 2026-08-10
    freshness_expectation: same_day
    status: active
```

## Dates mean different things

Track the date an event occurred, the date a document was written, the date it was exported, the date the Brain observed it, and the date someone verified it. One `updated_at` field cannot carry all five meanings.

## Preserve conflicts

Suppose ServiceTitan says a job is scheduled while an operations sheet says equipment is missing. Report both records. State which field each source controls. Route the operational conflict to the named owner before dispatch.

Do not silently choose the record that makes the task easier.

## Minimum claim metadata

```text
claim_id
entity_id
source_id
source_uri
owner
visibility
observed_at
valid_from
valid_to
last_verified
supersedes
confidence
```

W3C PROV-O has a formal vocabulary for entities, activities, agents, revisions, derivations, timestamps, and sources. You do not need to adopt the whole standard to borrow its discipline.

