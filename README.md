# GZLOZONE GG Preamp

**Published docs (read online):** [https://angelacoustics.github.io/gzlozone-gg-preamp/](https://angelacoustics.github.io/gzlozone-gg-preamp/) — workshop guide, troubleshooting, photos. This repository is the source; run `npm run build:pages` after edits ([GITHUB-PAGES.md](./GITHUB-PAGES.md)).

**Rozenblit grounded-grid (GG) line stage + matching PSU** — reverse-engineered documentation for the Zero Zone / GZLOZONE **GG-PRE** + **GG-PSU** kit pair. This is **not** a Marantz Model 7 circuit (see [comparison notes](./marantz-7-vs-gg-reference.md) if you want that context).

---

## Two boards — two doc sections

| Board | Role | Documentation hub |
|-------|------|-------------------|
| **[GG-PRE AMP](./gg-pre/README.md)** | Stereo tube **line preamp** (3× 12AU7, grounded-grid) | [gg-pre/README.md](./gg-pre/README.md) |
| **[GG-PSU](./gg-psu/README.md)** | **±200 V** + filament power supply | [gg-psu/README.md](./gg-psu/README.md) |

```
  R20-TS4803A trafo (230 V: RED–GRY tied)
         │
    GG-PSU ──±200 V, +12, GND──► GG-PRE AMP ──► IN / OUT (stereo)
```

**Step-by-step assembly:** [BUILD.md](./BUILD.md) (trafo, PSU, preamp, IEC, Alps pot, RCAs, star ground).  
**PSU +200 V sag:** [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md).  
**Idle hum checklist:** [gg-idle-hum.md](./gg-idle-hum.md) (RCA isolation, star ground, shorted inputs).  
**Optional 1 kHz check:** [gg-scope-test.md](./gg-scope-test.md).  
**First music listen:** [gg-music-listen.md](./gg-music-listen.md) (Phase 5.2).

Transformer details: [gg-psu/transformer.md](./gg-psu/transformer.md) (**NL/EU: 230 V, 50 Hz**, RED–GRY series primary).

**Safety:** ±200 V is lethal. Discharge electrolytics before probing either board.

---

## System interconnection (quick)

| GG-PRE power terminal (top→bottom) | Expected from GG-PSU **I** |
|-----------------------------------|----------------------------|
| `−200V` | Negative regulated HV |
| `+12` | Filament DC (~12–12.6 V) |
| `+200V` | Positive regulated HV |
| `GND` | Common |

Preamp connectors and topology: **[GG-PRE docs](./gg-pre/README.md)**.  
PSU strapping and BOM: **[GG-PSU docs](./gg-psu/README.md)**.

---

## Project-wide files

| File | Purpose |
|------|---------|
| **[BUILD.md](./BUILD.md)** | **Workshop build guide** — phased checklists, wiring, measurements |
| [gg-idle-hum.md](./gg-idle-hum.md) | **Idle hum on both outputs** — star, shorted inputs, heater rail, then scope branch |
| [gg-scope-test.md](./gg-scope-test.md) | Optional **1 kHz** scope/generator pass (Phase 5.2a) |
| [gg-music-listen.md](./gg-music-listen.md) | **First line-level listen** — grounding, level, L/R check (Phase 5.2) |
| [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md) | **+200 V sag under load** — PSU pair A (Q1) cold check and load test |
| [HANDOFF.md](./HANDOFF.md) | **Reference build status** — what the documented unit already measured |
| [GITHUB-PAGES.md](./GITHUB-PAGES.md) | Publish static docs on GitHub Pages |
| [pcb-photos/build/](./pcb-photos/build/) | Chassis / inlet build progress photos |
| [marantz-7-vs-gg-reference.md](./marantz-7-vs-gg-reference.md) | Marantz 7 vs GG kit map, roles, **star grounding** |
| [sketches/](./sketches/) | Hand-drawn–style schematics and SVG exports |
| [tools/](./tools/) | Printable **RCA knurl spanner** (STL) — see [BUILD.md §1.3](./BUILD.md) |

Board-specific schematics live under **GG-PRE** or **GG-PSU** hubs above.

---

## Confidence legend (both boards)

**C** = confirmed (silkscreen, user measure, part read) · **I** = inferred · **U** = unknown

---

## Related context (optional)

**Comparison vs Marantz Model 7, signal-path roles, and star-ground notes:** [marantz-7-vs-gg-reference.md](./marantz-7-vs-gg-reference.md) (includes lineage vs [Kikitronic GG kit](https://kikitronic.blogspot.com/2009/11/grounded-grid-pre-amplifier.html)).
