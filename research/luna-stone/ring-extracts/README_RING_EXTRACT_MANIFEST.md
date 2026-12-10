# Luna Stone Natal Medallion — Controlled Ring Extracts

**Status:** Derived source-layer extracts; not original independently supplied SVGs.  
**Repository branch:** `luna-stone-ring-extracts`  
**Authoritative source:** `Luna_Stone_Natal_Medallion_Conjunction_Refinement_04.svg`  
**Source Git blob SHA:** `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`  
**Source coordinate system:** `width="1500" height="1500" viewBox="0 0 1500 1500"`

## Extraction contract

- All extracts retain the exact source coordinate system and original element coordinates.
- No new ring-level rotation, translation, scaling, or reorientation is applied. Existing transforms embedded in the source Saturn and Neptune setting groups are preserved exactly.
- Each extract embeds the source `<defs>` block and includes only the assigned source geometry layer.
- The extracts are intended to register by direct overlay at their common 1500 × 1500 origin.
- The source SVG remains unchanged and authoritative.
- Shared ornamental framing, background, perimeter, central bezel, bail, chain, and caption are deliberately excluded from these four analytical ring layers. They remain in the master source, not silently reassigned to a ring.

## Layer mapping

| Extract | Source elements | Included geometry |
|---|---:|---|
| Ring 01 — Zodiac | 24 | 12 zodiac divider lines + 12 zodiac glyphs |
| Ring 02 — Placidus | 44 | 12 house cusp rays + 12 endpoint markers + 12 house numerals + 4 principal axes + 4 axis labels |
| Ring 03 — Planetary | 11 | 10 planetary setting groups + Saturn–Neptune shared station datum |
| Ring 04 — Aspects | 1 group | Complete `planetary-aspect-network-v2-4` group |

## Important interpretation boundary

These extracts are **layer-isolated SVGs**, not four independently oriented or independently movable rings. The source has one shared astronomical registration. Ring 2 includes the four principal axes because they are integral to the house/angle framework in this master. Ring 3 includes the Saturn–Neptune shared station datum because it belongs to the planetary setting geometry. Ring 4 preserves the source aspect network as a single complete group.

## Source audit notes

The master control record reports 55 line elements and 41 text elements. The extraction mapping above uses the master SVG's actual top-level element sequence and identified group IDs. Existing Saturn/Neptune source-group transforms are retained. No astrological positions or aspect relationships were recalculated.

## Four-layer registration overlay — audit recomposition

**Artifact:** `Luna_Stone_Natal_Medallion_Four_Layer_Registration_Overlay_AUDIT.svg`  
**Path:** `research/luna-stone/ring-extracts/Luna_Stone_Natal_Medallion_Four_Layer_Registration_Overlay_AUDIT.svg`  
**Creation commit:** `48b538c7cb1ebed9faa331de88dbf9f3e3f989d8`  
**Verified overlay blob SHA:** `85ebc281a98610a4f5918cc88efce6df1bc17fde`

The audit recomposition places all four extracts on one 1500 × 1500 canvas at their unchanged source coordinates. The layer order is Zodiac → Placidus houses/axes → Aspect network → Planetary settings. This preserves the source relationship in which aspect lines sit beneath the planetary setting geometry. The overlay uses one shared copy of the source definitions and introduces no new geometry transforms; the two transforms present are the original Saturn and Neptune source transforms.

The overlay is a **registration audit artifact only**. It is not a replacement master, not an independently approved design revision, and not a manufacturing-ready deliverable. Structural fetch-back verification passed: expected root dimensions/viewBox, shared definitions, all four layer wrappers, source-master SHA marker, and closing SVG element were confirmed. **Visual rendering, pixel-level overlay comparison, and physical/manufacturing validation remain outstanding.**

### Structural registration audit detail

A fresh fetch-back comparison confirmed that the overlay root element exactly matches the source master root, and the shared `<defs>` block is byte-identical to the master in all four extracts and the overlay. The recomposed overlay contains 55 line elements, 96 circles, 40 text elements, 26 paths, 10 ellipses, and 16 SVG groups. All ten planetary setting groups, the Saturn–Neptune shared station datum, and the complete aspect-network group are present. The two `transform` attributes in the overlay are the preserved source Saturn and Neptune transforms. The master control record's additional text element is the excluded master caption, not a missing analytical layer element.
