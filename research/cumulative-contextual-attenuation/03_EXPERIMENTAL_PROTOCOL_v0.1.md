# CCA Experimental Protocol v0.1
## Controlled Test of Successive Conversational Summarization

**Document ID:** IFD-CCA-001-EXP  
**Version:** 0.1  
**Status:** PROPOSED — NOT YET EXECUTED

## 1. Aim

Test whether successive summarization of a fixed conversation produces measurable changes in informational fidelity relative to the original source, and whether any observed change is cumulative across generations.

## 2. Design

Use a frozen source conversation and compare at least three conditions:

- **Condition A — Direct source:** The evaluator or model receives the original source record.
- **Condition B — Single summary:** A summary is generated directly from the original source and evaluated.
- **Condition C — Iterative summaries:** Each new summary is generated from the immediately preceding summary, for a predefined number of generations.

Where feasible, add a fourth condition using a structured continuity packet that preserves propositions, relationships, decisions, corrections, provenance, open questions, and next action.

## 3. Source selection and freezing

Select a conversation that contains enough identifiable propositions, conceptual relationships, definitions, corrections, qualifications, and developmental steps to support scoring.

Preserve an unmodified source copy. Record its exact repository path, version, date, and cryptographic hash where available. Do not use a source whose relevant content cannot be inspected.

Before generating any summaries, create a baseline inventory of:
- Atomic propositions.
- Conceptual relationships.
- Defined terms.
- Corrections and rejected interpretations.
- Decisions and their rationale.
- Qualifications and evidence-status labels.
- Unresolved questions and next actions.

The baseline must be created independently of the summaries and frozen before testing.

## 4. Experimental controls

Record for every generation:
- Model/provider and exact model identifier when exposed.
- Date and time.
- System and user prompts.
- Relevant settings, including temperature where available.
- Source input and generated output.
- Context limits or truncation behavior if known.
- Whether the model had access to any material beyond the designated input.

Keep prompts and settings constant across comparable conditions. If exact controls are unavailable, document the limitation.

## 5. Generation procedure

1. Generate one summary directly from the frozen source.
2. Generate iterative summaries by summarizing the immediately preceding summary, not by silently reintroducing the original.
3. Preserve every intermediate generation as an immutable artifact.
4. Evaluate each generation against the same frozen baseline.
5. Repeat the sequence with additional source conversations and, where practical, additional models or prompt strategies.

Do not edit a generated summary before scoring it. Any corrected or optimized version must be treated as a separate condition.

## 6. Scoring

For each baseline item, score:
- 1 = accurately preserved.
- 0.5 = partially preserved, materially incomplete, or ambiguously represented.
- 0 = omitted, contradicted, or materially distorted.

Score propositions and relationships separately. Record a brief rationale and a source location for every non-full score.

For each category, calculate:

Retention score = sum of item scores / number of baseline items.

Report proposition retention, relationship retention, terminology fidelity, developmental fidelity, historical fidelity, qualification fidelity, and reconstruction fidelity separately. Do not combine them into a single headline score unless a justified weighting scheme is established in advance.

Where practical, use two independent evaluators who are blind to generation number. Resolve disagreements transparently and retain original ratings.

## 7. Reconstruction test

Prepare a fixed set of questions answerable from the original conversation. Ask the same questions using:
- The original source.
- The single summary.
- Each iterative summary.

Compare answers with a predefined answer key derived from the original. Score factual accuracy, relationship accuracy, qualification accuracy, and unsupported additions separately.

Fluency and confidence are not scoring criteria for correctness.

## 8. Analysis

Plot or tabulate each fidelity dimension by generation. Examine whether scores decline monotonically, fluctuate, remain stable, or improve.

A cumulative attenuation claim requires evidence of progressive degradation across successive generations, not merely a difference between the source and one summary.

Report variation across source conversations, models, prompts, and evaluators. Do not generalize beyond the tested conditions.

## 9. Disconfirmation and alternative explanations

The hypothesis is weakened or not supported if:
- Iterative summaries show no reliable progressive loss.
- Summaries preserve or improve the measured target fidelity.
- Apparent losses are better explained by context truncation, retrieval failure, evaluator disagreement, or model variability.
- Results fail to replicate.

A result of no measurable attenuation is a valid result.

## 10. Minimum reporting requirements

Publish or archive:
- Frozen source identity and hash.
- Baseline inventory and scoring key.
- Full prompts and model conditions.
- All intermediate summaries.
- Raw evaluator scores and rationales.
- Calculations and analysis.
- Deviations from protocol.
- Limitations and alternative explanations.

## 11. Current execution state

Protocol v0.1 is proposed only. No experiment has been run under this protocol. No measurements or empirical findings are claimed.

**Next action:** select and freeze a suitable source conversation, then construct the baseline inventory before generating summaries.
