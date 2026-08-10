---
layout: default
title: Test and maintain
---

# Test the ugly cases

Run at least these six scenarios:

1. A straightforward current fact.
2. Two sources that disagree.
3. A stale document with a newer replacement.
4. One entity with two aliases.
5. A restricted source requested by an unauthorized user.
6. An action request with no done condition or approval.

Passing means the agent cites the right evidence, notices time and conflict, resolves the alias, respects visibility, and pauses at the approval boundary. A fluent answer can still fail.

## Maintenance cadence

| Cadence | Review |
| --- | --- |
| Weekly | Broken links, stale source observations, failed scenarios |
| Monthly | Unresolved conflicts, aliases, owners, permission changes |
| Quarterly | Decisions, workflows, automation boundaries |
| Every 3 to 6 months | Models, tools, storage design, and rebuild cost |

Keep a review date in the repository. If no one owns the review, every freshness field becomes decoration.

## Rebuild without losing memory

The filesystem format buys portability. A new retrieval service can read the same source manifest, registries, decisions, and scenarios. The model can change too. Stable IDs and evidence links carry the history across the swap.
