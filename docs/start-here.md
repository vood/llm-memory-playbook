---
layout: default
title: Start here
---

# Start with one decision that keeps going wrong

A Company AI Brain is a versioned map that tells an agent where evidence lives, how records relate, which source has authority, what changed, and what counts as done.

You probably need one if an agent repeatedly:

- asks for the same background;
- quotes an old document after a policy changed;
- merges two customers, products, or projects with similar names;
- chooses a convenient answer when sources disagree;
- finishes a plan but cannot prove the outcome exists.

You do not need a full platform to test the idea. A private Git repository with Markdown and YAML is enough for the first pass.

## Smallest useful version

Create these six files:

```text
company-brain/
├── README.md
├── AGENTS.md
├── data/
│   ├── overview.md
│   ├── source-manifest.yml
│   ├── registries/accounts.yml
│   └── decisions/first-decision.md
└── tests/scenarios.md
```

`overview.md` gives a short orientation. `source-manifest.yml` names authority, freshness, owner, and visibility. Registries resolve aliases. Decision records preserve reasons. `AGENTS.md` sets behavior. Scenarios tell you whether the system works.

## Limits

The Brain does not need to duplicate every document. It does not grant access that the agent lacks in the source system. It does not make stale facts current. And it cannot settle a conflict that has no human owner.

Pick a narrow workflow. Shipping status, renewal risk, hiring approval, travel booking, and technician dispatch all work. Choose one with a visible outcome and at least two source systems.

[Build the first version in 30 minutes](build-in-30-minutes.md).
