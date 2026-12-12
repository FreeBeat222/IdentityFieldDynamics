# IFD ONTOLOGY INVESTIGATION™ — Recovery Contract

**Document ID:** IFD-OI-006 | **Version:** 1.0 | **Status:** ACTIVE CONTROL

## Purpose

Restore the investigation's documented state across conversational tabs without relying on remembered summaries as authoritative evidence.

## Recovery sequence

**RECOVER → VERIFY → RECOGNIZE → CONTINUE**

### Required sequence for every new tab

1. Open the [Master Index](00_IFD_ONTOLOGY_INVESTIGATION_MASTER_INDEX.md) from the canonical GitHub repository.
2. Record the exact source URL/path and blob SHA returned by the source tool. Do not reuse a SHA from prior context as current verification.
3. Read the [Current Checkpoint](07_CURRENT_CHECKPOINT.md) completely. Identify its exact next action.
4. Read the [Research Foundation](01_RESEARCH_FOUNDATION.md) and [Verification Register](05_VERIFICATION_REGISTER.md) when needed to resolve definitions, status, or provenance.
5. Follow the relevant dossier and TRACE references before asserting the history or content of a research decision.
6. Report separately: records retrieved in this conversation; records known only from prior context; records not accessed or not verified.
7. Resume only from the verified next action. Do not restart completed work without cause.

## Session close / checkpoint update

Before ending a substantial research session:
- Update the TRACE register with material decisions, corrections, discoveries, and unresolved questions.
- Update relevant dossier(s) and the comparative matrix.
- Update the verification register for changed claims and source checks.
- Update the current checkpoint with objective, verified result, evidence, open items, exact next action, and recovery limits.
- Update the master index only when its navigation or current-state summary changes.
- Fetch changed files back and verify the actual saved content and blob SHA.

## Evidence and provenance firewall

Never represent an assistant summary, prior context, or plausible reconstruction as a source record retrieved in the current conversation. Distinguish user-originated statements, assistant proposals, external sources, interpretations, and established findings. A file write is not a successful recovery test. A successful read-back is not a fresh-tab recovery test.

## Failure handling

If GitHub access fails, a path cannot be resolved, or a record cannot be read, state the failure and preserve the last verified checkpoint. Do not invent replacement sources, hashes, or completion claims.

## Cross-tab recovery test

A future fresh tab must:
- Retrieve this contract and master index from GitHub.
- Retrieve the checkpoint.
- State the exact recorded next action.
- Correctly identify the current research status and unresolved issues.
- Avoid relying on this conversation's summary as the source of truth.

Only after this test passes may cross-tab recovery be marked VERIFIED.
