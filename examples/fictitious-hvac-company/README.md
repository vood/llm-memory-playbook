# Fictitious HVAC operations example

This example uses a fictional field-service company. No record refers to a real customer or job.

## Problem

Technician visits live in ServiceTitan. Operations also keeps exception notes in a spreadsheet. CRM owns account identity. ClickHouse stores analytics. A dispatch agent needs all four, but each source controls different claims.

## Example conflict

ServiceTitan says job `HVAC-1042` is scheduled for August 11. The operations sheet says the required condenser has not arrived.

The dispatch answer should read:

> Job HVAC-1042 is scheduled in ServiceTitan as of August 10. The operations sheet has a same-day equipment exception. ServiceTitan controls the visit status, while the sheet controls the exception note. Dispatch requires operations review before a technician is sent.

That answer preserves the conflict, applies field-level authority, and stops at the review boundary.

## Files

- [`source-manifest.yml`](source-manifest.yml)
- [`job-status-workflow.md`](job-status-workflow.md)
- [`sample-agent-answer.md`](sample-agent-answer.md)

