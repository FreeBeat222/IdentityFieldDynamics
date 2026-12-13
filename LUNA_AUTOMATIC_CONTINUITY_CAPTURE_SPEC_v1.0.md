# LUNA Automatic Continuity Capture — Engineering Specification v1.0

**Status:** PAUSED INDEFINITELY BY USER DECISION — 2026-12-13. Retained as historical target architecture; no active implementation is authorized while the required live-conversation event source is unavailable.
**Purpose:** Preserve useful conversational continuity automatically without storing full conversations or allowing conversational debris into the active knowledge base.

## 1. Governing requirement

Continuity capture must operate automatically during and after conversations. Rick must not need to issue a save command, remember a checkpoint cadence, or manually curate routine session state.

The system MUST NOT archive full conversation transcripts as its continuity store.

## 2. What is captured

Capture only these durable information classes:

1. **Decision** — an explicit user choice, authorization, rejection, constraint, or adopted direction.
2. **Resolution** — an issue explicitly settled, including the resolution and any superseded position.
3. **Correction** — a user correction to a factual claim, project state, terminology, or prior record.
4. **Research finding** — a material result with its evidence and limits.
5. **Working-state summary** — current objective, verified progress, unresolved items, dependencies, and one next executable action.

Every item carries provenance: conversation reference or source locator, timestamp, project/workstream, author (user/assistant/external source), confidence/status, and links to evidence. User decisions must never be silently upgraded from assistant inference.

## 3. What is excluded

Do not persist:
- greetings, banter, jokes, emotional emphasis, repeated wording, or conversational filler;
- assistant proposals not adopted by the user;
- abandoned exploratory branches that produced no durable finding;
- duplicate restatements of an existing decision;
- superseded drafts as active state;
- speculative reconstructions presented as fact;
- raw transcripts or bulk message dumps.

A candidate that does not meet the capture criteria is discarded from the continuity store.

## 4. State and conflict model

- Decisions and resolutions are recorded as structured events, not buried in prose summaries.
- A later explicit correction or replacement supersedes the earlier active value; it does not create two competing current truths.
- Historical provenance may remain available for audit, but superseded content is excluded from active retrieval and summaries.
- Project checkpoints and recovery summaries are derived views of the decision/event records. They are not independent authorities.
- On recovery, reconcile the latest events against every derived summary before selecting current state.
- If provenance or intent is ambiguous, mark it unresolved; do not infer a decision.

## 5. Minimal storage model

Each captured item should include:
- stable event ID;
- event type;
- project/workstream;
- concise normalized statement;
- exact user wording where needed to preserve authorization or critical nuance;
- event timestamp and source conversation reference;
- status: active, superseded, resolved, or unresolved;
- supersedes/superseded-by links where applicable;
- evidence/source references;
- derived summary update marker.

No contact details or unrelated personal data are to be collected as part of this continuity system.

## 6. Processing pipeline

1. **Acquire:** receive authorized conversation messages or conversation-end events from a supported source.
2. **Extract:** identify candidate decisions, resolutions, corrections, findings, and state changes.
3. **Classify:** reject debris and assistant-only proposals; identify the relevant project.
4. **Reconcile:** compare candidates with existing event records to detect duplicates, conflicts, and supersession.
5. **Persist:** write only qualifying structured events.
6. **Derive:** update compact project summaries, recovery checkpoint, and index pointers.
7. **Verify:** read back the persisted event and derived state; record write failures visibly.
8. **Recover:** load the compact summaries and latest relevant events; never replay a full transcript as the normal recovery method.

## 7. Automation boundary — critical feasibility finding

The currently inspected ChatGPT/GitHub tool surface exposes repository read/write operations and scheduled automations, but no authorized API or event stream that supplies the live ChatGPT conversation to an external capture process. Scheduled automations do not inherit this tab's live conversation context. A GitHub Action cannot capture messages it cannot receive.

Therefore, **automatic capture is not operational today**. Creating a scheduled reminder, GitHub workflow, or another manual command would not satisfy the requirement and must not be represented as the solution.

Implementation is blocked on identifying and authorizing a real conversation-event source, such as a supported platform integration or a client-side capture component with explicit access to the conversation content. The implementation must be tested end-to-end in a fresh conversation before the status can change to OPERATIONAL.

## 8. Cleanup and retention

- Keep one canonical active record for each current decision or project state.
- Remove obsolete summaries, duplicate checkpoints, stale next-action blocks, and abandoned process instructions from active retrieval.
- Retain historical decision provenance only where it explains a material change, supports an audit, or is required by the user.
- Do not preserve whole transcripts as a substitute for structured provenance.
- Do not delete canonical research evidence, adopted specifications, or unresolved decisions merely because they are old.
- Physical deletion from GitHub history is distinct from removing a file from the current branch; do not claim historical erasure unless separately verified.

## 9. Acceptance tests

The system is operational only after it passes all of the following:
- captures an explicit decision without a user save command;
- excludes banter, repetition, and unadopted assistant suggestions;
- captures a resolution and marks the earlier state superseded;
- updates the correct project summary and next action;
- survives a fresh-chat recovery with provenance and no stale-state regression;
- handles ambiguous or failed writes without claiming success;
- stores no full transcript in the continuity repository;
- demonstrates repeatability across multiple fresh conversations.

## 10. Disposition and resumption condition

HARD SHARK™, as specified around automatic live-conversation capture, was paused indefinitely by Rick on 2026-12-13. This specification is retained as historical architecture and is not the active CHIMPBOT™ operating specification.

Do not resume implementation merely because a possible event source is discovered. Resumption requires both (a) an authorized, supported source that demonstrably delivers message content and stable conversation references, and (b) Rick's renewed authorization to resume HARD SHARK. Until then, the architecture remains paused. CHIMPBOT continues as the in-house conversational continuity system using currently available capabilities; do not represent it as automatic capture or as having implemented this specification.
