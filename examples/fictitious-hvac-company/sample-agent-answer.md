# Sample agent answer

## Answer

Job `HVAC-1042` is scheduled for August 11. It has an unresolved equipment exception, so it is not ready for dispatch.

## Evidence

- Visit status: `field-service-jobs`, observed August 10, 2026.
- Equipment exception: `ops-exceptions`, observed August 10, 2026.

## Confidence

High for the two source records. Low for physical equipment readiness until operations verifies the note.

## Conflict

The scheduled visit and the equipment exception can coexist. They create a dispatch block that needs human review.

## Next action

Operations manager approval is required before assignment or dispatch.

