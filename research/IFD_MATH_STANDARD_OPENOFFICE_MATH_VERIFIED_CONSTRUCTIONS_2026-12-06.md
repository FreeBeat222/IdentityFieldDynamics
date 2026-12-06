# IFD Math Standard — Verified OpenOffice Math Construction
**Record date:** 2026-12-06  
**Status:** VERIFIED IN APACHE OPENOFFICE WRITER 4.1.16  
**Application:** Apache OpenOffice Writer 4.1.16 / embedded OpenOffice Math formula object

## 1. Verified construction

The following construction combines the indexed five-stage AIIST function with its recursive transition in one OpenOffice Math formula object.

### Intended mathematical structure

\[
\begin{aligned}
A_n(k)&=
\begin{cases}
\text{ACTION} & k=1\\
\text{IDENTITY} & k=2\\
\text{INTERACTION} & k=3\\
\text{SYNERGY} & k=4\\
\text{TRACE} & k=5
\end{cases}\\[6pt]
A_n(5)&\rightarrow A_{n+1}(1)
\end{aligned}
\]

### Exact OpenOffice Math command text

Paste this command text into the OpenOffice Math command-entry area:

```text
stack {
A_n(k) = left lbrace matrix {
"ACTION" # k = 1 ##
"IDENTITY" # k = 2 ##
"INTERACTION" # k = 3 ##
"SYNERGY" # k = 4 ##
"TRACE" # k = 5
} right none
#
alignl A_n(5) rightarrow A_{n+1}(1)
}
```

## 2. Verified rendering result

The user tested this exact command text in Writer and confirmed that the rendered formula is an exact match for the intended mathematical structure.

Verified details:
- The five AIIST stages appear as a piecewise/indexed function.
- Each stage label is paired with its corresponding condition, (k=1) through (k=5).
- The recursive transition is rendered as (A_n(5) \rightarrow A_{n+1}(1)).
- The recursive transition is left-aligned beneath the indexed function.
- The construction renders successfully at 18 pt in the user's Writer document.
- The entire construction is contained in one embedded OpenOffice Math formula object.

## 3. Alignment rule discovered

OpenOffice Math's `stack` construction centers its lines by default. Applying `alignl` to the second line explicitly left-aligns the recursive transition:

```text
alignl A_n(5) rightarrow A_{n+1}(1)
```

This is a verified formatting correction. Do not remove `alignl` if the intended layout is to have the recursive transition start at the left edge of the construction.

## 4. Interpretation and canonical-status boundary

This record verifies the **OpenOffice Math syntax and rendered layout**. It does not, by itself, declare this indexed-function notation to be a canonical IFD equation or alter the canonical AIIST sequence.

The canonical AIIST sequence remains:

**ACTION → IDENTITY → INTERACTION → SYNERGY → TRACE**

The recursive continuation remains:

**TRACEₙ → ACTIONₙ₊₁**

The indexed function is a mathematical representation of the five ordered stages; its successful rendering is an implementation/layout verification, not a theoretical validation.

## 5. Test provenance

- **Test date:** 2026-12-06
- **User-reported result:** “It's now an exact match of your intended result.”
- **Final alignment correction:** `alignl` applied to the recursive transition line.
- **Verification scope:** command syntax, indexed piecewise layout, recursive transition, and left alignment in Apache OpenOffice Writer 4.1.16.

---
**Record classification:** IFD Math Standard / verified OpenOffice Math construction.
