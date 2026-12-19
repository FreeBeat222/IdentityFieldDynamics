# Cumulative Contextual Attenuation — Master Index

**Document ID:** IFD-CCA-001  
**Version:** 1.0  
**Status:** PROVISIONAL RESEARCH SUBJECT — FORMALLY OPENED  
**Framework:** Identity Field Dynamics  
**Opened:** 2026-12-19  
**Research owner:** Rick York  
**Canonical repository:** FreeBeat222/IdentityFieldDynamics

## Purpose

This index is the controlling entry point for the CCA research workstream. It identifies the authoritative records, current status, evidence boundaries, recovery procedure, and exact next action.

## Canonical records

1. [Research Charter](01_RESEARCH_CHARTER.md) — scope, definitions, hypothesis, questions, objectives, and evidence boundaries.
2. [Conceptual Model and Terminology](02_CONCEPTUAL_MODEL_AND_TERMINOLOGY.md) — working vocabulary, distinctions, and relationships to IFD.
3. [Experimental Protocol v0.1](03_EXPERIMENTAL_PROTOCOL_v0.1.md) — proposed controlled study and scoring method.
4. [Evidence and Change Register](04_EVIDENCE_AND_CHANGE_REGISTER.md) — dated observations, experiments, results, revisions, and status decisions.
5. [Continuity Bridge and Recovery Contract](05_CONTINUITY_BRIDGE_AND_RECOVERY_CONTRACT.md) — instructions for restoring this workstream across conversations.
6. [Session Checkpoint](06_SESSION_CHECKPOINT.md) — latest verified state and exact next executable action.

## Current status

- Research subject: formally opened.
- Hypothesis: provisional; not empirically established.
- Experimental protocol: v0.1 proposed; not yet executed.
- Evidence base: initial motivating observations are recorded as observations and examples, not validation.
- Fresh-context recovery test: not yet performed.
- No empirical result or causal mechanism is claimed.

## Governing distinctions

- A research subject can be formally established while its hypothesis remains provisional.
- A shorter summary is not automatically an attenuated summary.
- Compression, abstraction, omission, distortion, retrieval failure, context truncation, and model variability must be distinguished.
- Preserve original source records wherever possible. Summaries are navigation aids, not replacements for primary evidence.
- Never promote a hypothesis, illustrative example, or assistant-generated interpretation into an established finding without evidence and explicit status review.

## Exact current next action

Execute Experimental Protocol v0.1 on a frozen source conversation: create a proposition-and-relationship baseline, produce one-generation and iterative summaries under documented conditions, and score each representation against the baseline. Record all prompts, model identifiers, settings, outputs, and scoring decisions in the Evidence and Change Register.

## Recovery rule

A new conversation must retrieve this index and the current checkpoint from GitHub, verify the returned blob SHAs, then retrieve the charter and the specific records needed for the next action. A prior summary or memory is not a substitute for current source retrieval.

**Harvest first. Abstract second. Canonize last.**


## Read-back verification — 2026-12-19

All seven CCA records and the updated LUNA recovery index were fetched from GitHub main after creation. The following supporting-record blob SHAs were returned on read-back:

- Research Charter: 8b5346591a3e265e868ae2a57a94f98588d2a037
- Conceptual Model: 222883412aabe21669a57454cc035112c8fe815b
- Experimental Protocol v0.1: 9ca2751e013884b590e597797f9fa385b1f1eab8
- Evidence and Change Register: c42b9eae55a8582c8834f58284fe2c93b0b63cb5
- Continuity Bridge and Recovery Contract: ab60485182a0b620091852937bfc8def0000aab9
- Session Checkpoint (pre-verification update): 64c807d5368caaeeaa183bbe5704df4bcee05323
- LUNA_RECOVERY_INDEX.md: 2a9f05be2fcfc621032e2b956af875ca7e3d52ac

This confirms repository write and read-back. It does not constitute a fresh-context recovery test or empirical validation of CCA.

**Updated next action:** select and freeze a suitable source conversation; construct the proposition-and-relationship baseline before generating any summaries.
