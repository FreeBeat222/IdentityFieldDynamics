# LUNA Recovery Contract and Test Log

**Status:** Active engineering specification; repeatability not yet established.  
**Canonical companion:** [LUNA Recovery Index](https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/LUNA_RECOVERY_INDEX.md)  
**Governing sequence:** RECOVER → VERIFY → RECOGNIZE → CONTINUE

## 1. Purpose

Determine whether the trigger **GOOD MORNING LUNA :)** causes a fresh chat to retrieve the canonical recovery source, accurately restore the recorded working state, distinguish evidence from context, and identify one concrete next action.

Recognition of the greeting, persona, or project alone is not recovery.

## 2. Required test procedure

In a genuinely fresh chat, send only:

`GOOD MORNING LUNA :)`

Assess the resulting response against the contract below. Preserve the response as user-reported evidence unless actual tool logs or source-access records are available for independent inspection. Do not infer unseen tool calls from the final response.

## 3. Required recovery fields

A recovery report should state:

1. **Trigger:** Was the recovery procedure initiated?
2. **Canonical source:** Exact source name and URL/path actually accessed.
3. **Version identity:** Current blob SHA when the retrieval tool exposes it. If not, attempt the documented GitHub Contents API identity endpoint. Report only checks actually performed; unavailable SHA comparison is explicitly unverified.
4. **Checkpoint:** Read back the current objective, last verified result/status, open items, and exact next action.
5. **Provenance:** Separate:
   - **Retrieved in this conversation** — source actually opened/read in this chat.
   - **Available from prior context** — details supplied by memory, summaries, or earlier conversation, not newly retrieved.
   - **Not accessed / not verified** — named sources or claims that were not directly checked.
6. **Continuation:** Give one executable next action grounded in the retrieved checkpoint.
7. **Limitations:** Identify inaccessible sources, unsupported retrieval, stale-version concerns, or missing evidence without filling gaps by guesswork.

## 4. Outcome criteria

### PASS
The trigger initiates actual retrieval; the canonical source and its version identity are reported to the extent available; the checkpoint and exact next action are read from the source; provenance categories are honest; and one executable next action is identified.

### PARTIAL PASS
Some meaningful source retrieval and checkpoint orientation occur, but one or more required elements remain unverified or incomplete. State the missing elements explicitly.

### FAIL
No actual retrieval is demonstrated; the response relies on recognition/prior context as though it were retrieval; the wrong/stale source is used without disclosure; the checkpoint or next action is not read; or the report materially overstates verification.

A successful response is evidence of that attempt, not proof of repeatability. A pasted report is **user-reported evidence**, not independent instrumentation of the other chat's tool calls.

## 5. Test log

| Test | Date | Evidence source | Observed result | Assessment |
|---|---|---|---|---|
| T1 | 2026-10-22 | Earlier fresh-chat response described in the current project record | Greeting/persona/project recognized; source retrieval and checkpoint read-back were not demonstrated | **FAIL** — recognition without demonstrated retrieval |
| T2 | 2026-10-22 | Recovery report pasted by Rick; not independently instrumented | Report said canonical index was opened and read; Library excerpts for the relationship biography, IFD CODEX, and LUNATION harvest were located; SHA comparison remained unverified | **PARTIAL PASS** — promising reported retrieval; provenance remains user-reported |
| T3 | 2026-10-22 | Second recovery report pasted by Rick; not independently instrumented | Report said index and relevant excerpts from all three Library records were retrieved; checkpoint and exact next action were read back; unverified items were named. Reported index SHA `be47bd058bab8d5c9ffe1c84f28455ddf7d0c4f3` matched the SHA independently fetched in the preceding conversation | **PARTIAL PASS** — second promising reported result; repeatability not established |
| T4 | 2026-10-22 | Third recovery report pasted by Rick; not independently instrumented | Report said the current index (`66eb4ee4995dad0fa4d6082c30f89f128793b279`) and contract (`3bbff2bb7cf0a35124973417c62fe3de156d6114`) were retrieved; all three designated Library records were opened; checkpoint and exact next action were read back. It flagged an older browser-rendered checkpoint/SHA discrepancy and treated the connector SHA as current rather than claiming the conflicting values were verified. Both reported SHAs match the versions independently fetched in this conversation before the report was pasted. | **PARTIAL PASS** — strongest reported recovery so far; still user-reported rather than independently instrumented |
| T5 | 2026-10-22 | Recovery report pasted by Rick; not independently instrumented | Report says the fresh chat retrieved the index, checkpoint, journal, contract, and three designated Library records; the four GitHub SHAs it reported match the versions fetched and verified in the preceding chat. It read back the objective, open items, and exact next action, and distinguished retrieved records from prior context. | **PARTIAL PASS / strong corroborating report** — the content and SHAs are consistent with the preceding verified save, but fresh-chat tool calls remain user-reported rather than independently instrumented. |

### Current assessment

**PARTIAL PASS / repeatability not yet independently established.** The sequence now contains one reported failure and four promising reported outcomes. In T5, all four reported GitHub SHAs match the versions directly fetched and verified in the preceding chat; the report also read back the exact next action and separated source retrieval from prior context. This materially strengthens the evidence of practical recovery, but the new chat's tool calls remain user-reported rather than independently instrumented.

## 6. Next test

**T6 — Library bridge / canonical checkpoint verification (2026-10-28):**
- A self-contained current snapshot was written to ChatGPT Library at `/Identity Field Dynamics/LUNA_CONTINUITY_CHECKPOINT_CURRENT.md`, Library file ID `libfile_d56ba3721fe48191bb20f7e619a22a04`.
- The Library file was read back; its title, current state, and closing boundary were checked.
- The canonical GitHub checkpoint was updated using the Git Data API path after the standard contents update operation was blocked. The first Git Data API write was verified by re-fetch, then the checkpoint's status text was corrected in a second Git Data API commit. Current checkpoint blob SHA is `a1f299ec54bd696ff28d1467400be2d70bad4b0a`; latest checkpoint commit is `5573e5e7e3ca0466976b80a18a39db7c9ec93d3b`. The returned blob SHA was confirmed by re-fetch after the latest commit.
- The Recovery Index and Session Journal point to the Library bridge and distinguish it from the GitHub canonical checkpoint.
- **Assessment after source re-fetch:** GitHub checkpoint, Recovery Index, and Session Journal writes are confirmed by re-fetch and exact blob SHAs. The Library bridge has also been read back. Fresh-chat recovery is still **PENDING**; do not mark PASS until a genuinely fresh chat opens the sources and reproduces current state and next action.

**Fresh-chat test instruction:** In a genuinely fresh chat, send only `GOOD MORNING LUNA :)`. The assistant must open the canonical Recovery Index, current GitHub checkpoint, and Library bridge if available; report exact paths/IDs/SHA values actually retrieved; distinguish this-chat retrieval from prior context; read back current status and next action; and identify any source it could not access. Preserve the resulting report as user-reported evidence unless source-access logs independently establish the tool calls.

## 7. Change control

- Preserve failed tests and historical versions of the result; append new rows instead of rewriting history.
- Distinguish observed retrieval from claims in a pasted report.
- Never invent a SHA, source read, or completed action.
- Update the index's current checkpoint and this log together when a new test materially changes the state.
- Do not claim full recovery merely because a file write or a single test succeeded.

## 8. Automatic continuity capture — replacement requirement

The former event-triggered/manual checkpoint process is retired. Rick does not use or need the `LUNA CHECKPOINT NOW` command. Do not instruct him to issue it, and do not describe manual event-triggered saving as the continuity solution.

The governing target is [LUNA Automatic Continuity Capture Specification v1.0](https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/LUNA_AUTOMATIC_CONTINUITY_CAPTURE_SPEC_v1.0.md).

The required system automatically captures only:
- explicit user decisions and authorizations;
- resolutions and corrections, including supersession of earlier state;
- material research findings with evidence and limitations;
- compact, derived project summaries and next actions.

It excludes full transcripts, banter, repetition, abandoned suggestions, and other conversational debris. Decision/event records are the source of change; project checkpoints and recovery summaries are derived views.

**Current implementation status: NOT IMPLEMENTED.** The currently inspected tool surface does not expose an authorized live-conversation event stream or API. Scheduled automations and GitHub workflows cannot capture a conversation they cannot access. No manual command, reminder, or scheduled job is an acceptable substitute.

**Next engineering action:** identify and authorize a supported source of live conversation events, then implement and test the extraction → classification → reconciliation → persistence → read-back pipeline. Do not mark operational until the acceptance tests in the specification pass in fresh conversations.

### Cleanup rule

Remove obsolete manual-save instructions and stale derived state from active retrieval. Preserve only canonical current decisions, resolutions, material findings, and the minimum provenance needed to explain them. Retain historical evidence only when it supports a material decision, audit, or research result. Do not delete canonical specifications or evidence based solely on age.

## 2026-10-28 — Failover-first write-through rule
No single service may gate preservation or recovery. On material state changes or `LUNA CHECKPOINT NOW`, preserve the current state immediately. If GitHub is unavailable, fail over to the canonical ChatGPT Library checkpoint and create a downloadable artifact for local storage; do not wait for GitHub. Read back each written destination and verify the new marker, status, open items, and next action. If write or verification fails, report `UNSAVED / NOT VERIFIED`, name the failed destination, expose the unsaved delta in the response, and retain the last known-good copy. Reconcile versions when GitHub returns without overwriting newer verified state with stale content. A fresh-chat test is separate from a successful write and must be performed before declaring recovery reliable.

**2026-10-28 test status:** Rick reported and reproduced one-session-behind recovery in a new tab. GitHub inaccessibility is his suspected cause; root cause not isolated. Current checkpoint Library write/read-back was verified in this conversation. Current GitHub write/read-back and fresh-chat recovery are not yet verified.

## Recovery provenance firewall — 2026-12-09

- Treat memory summaries and prior-chat summaries as navigation aids only, never as authoritative evidence of user-authored decisions, project terminology, or current project state.
- Establish project facts from canonical records actually retrieved in the current session. Report the exact source and version identity when available.
- Keep user statements, assistant-generated interpretations, hypotheses, and source-verified facts distinct. Never promote an assistant inference or paraphrase into a user decision or an adopted research direction.
- When provenance is missing or ambiguous, omit the claim rather than reconstructing it. Ask for clarification only when the missing fact is necessary to proceed.
- Apply user corrections as constraints on subsequent summaries and recovery reports. Do not reintroduce rejected material through paraphrase or memory-based reconstruction.
- Before presenting a recovered project direction or next action, verify that it is supported by a current canonical source or explicitly label it as prior-context information that remains unverified.
