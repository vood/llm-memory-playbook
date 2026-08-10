# Workflow: next-day dispatch review

## Objective

Review tomorrow's scheduled installation visits.

## Done when

Every scheduled job has an assigned technician, an available equipment record, and no unresolved dispatch block.

## Plan

1. Read scheduled visits from `field-service-jobs`.
2. Resolve account and property IDs through the CRM registry.
3. Read same-day exception notes from `ops-exceptions`.
4. Flag missing technicians, equipment conflicts, and status conflicts.
5. Ask the operations manager to resolve each dispatch block.
6. Verify the final status in ServiceTitan.

## Approval boundary

The agent may prepare the review. It may not change a visit, assign a technician, or clear an exception without operations approval.

