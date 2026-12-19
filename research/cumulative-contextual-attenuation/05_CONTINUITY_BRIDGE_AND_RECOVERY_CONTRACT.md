# CCA Continuity Bridge and Recovery Contract

**Document ID:** IFD-CCA-001-CONT  
**Version:** 1.0  
**Status:** ACTIVE PROCEDURE — RECOVERY TEST PENDING

## 1. Purpose

Preserve the identity, provenance, decisions, conceptual architecture, evidence status, and exact working state of the CCA research subject across separate ChatGPT conversations and context windows.

This bridge follows the persistent-record pattern previously used for “Mischief Mouse in Her House”: canonical project index, governing project record, concept/canon record, preserved evidence, and explicit recovery and handoff procedures.

## 2. Canonical authority

The controlling entry point is:
research/cumulative-contextual-attenuation/00_MASTER_INDEX.md

The latest working state is:
research/cumulative-contextual-attenuation/06_SESSION_CHECKPOINT.md

The charter, conceptual model, experimental protocol, and evidence register are canonical supporting records. A conversational summary is never a substitute for retrieving these records.

## 3. Recovery sequence

At the start of a new CCA work session:

1. Retrieve the master index from the main branch.
2. Record the actual blob SHA returned by GitHub.
3. Retrieve the session checkpoint and record its actual blob SHA.
4. Retrieve the research charter and conceptual model.
5. Retrieve the experimental protocol and evidence register when planning, conducting, or interpreting experiments.
6. Distinguish records retrieved in the current session from information available only in prior conversational context.
7. Report the current status, last verified result, open items, and exact next action.
8. Continue from the verified next action; do not reconstruct missing history from memory.

If any source cannot be accessed, state that it was not accessed or verified. Do not claim a successful recovery.

## 4. Session continuity packet

At the end of a substantial work session, update the checkpoint with:

- Objective.
- Last verified result.
- Evidence and exact paths.
- Decisions authorized by the user.
- Definitions or protocol changes.
- Hypotheses and interpretations, clearly labeled.
- Open questions and unresolved disagreements.
- Exact next executable action.
- Recovery limitations.

Do not save a full transcript as a substitute for structured continuity. Preserve primary source records and raw experimental artifacts separately.

## 5. Provenance and status controls

- Preserve original source material and intermediate summary generations.
- Never overwrite raw experimental outputs.
- Record model identifiers, prompts, settings, and dates where available.
- Distinguish user statements, assistant interpretations, hypotheses, data, results, and findings.
- Do not promote provisional concepts to established findings through repeated summaries.
- Any change to the definition, hypothesis, measurement method, or protocol requires a dated register entry and a versioned record.
- If a later source conflicts with an earlier record, preserve both and document the reconciliation; do not silently harmonize them.

## 6. Recovery verification

A successful write is not proof of recovery in a future conversation. A separate fresh-context test must retrieve the canonical records, report their actual SHAs, identify the exact next action, and avoid unsupported reconstruction.

**Current state:** Records are being established. Fresh-context recovery test has not yet been performed.
