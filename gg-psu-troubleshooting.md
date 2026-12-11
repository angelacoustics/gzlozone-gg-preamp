[← BUILD.md](./BUILD.md) · [gg-psu-schematic.md](./gg-psu-schematic.md)

# GG-PSU — +200 V sag under load (pair A)

**Symptom:** With GG-PRE connected and tubes in, **+200 V** collapses (~46–120 V) while **−200 V** and **+12 V** stay OK. PSU alone reads ±202 V on a high-Z DMM **with no load** — that does **not** prove current capability.

**Prime suspect:** **Pair A** (VDC-OUT screws **1–2**), pass device **Q1 (2SK2700)** and associates **BR1**, **C1 (100 µF/400 V)**, **R3/R4**, zener **CR1** (left) / twin (right). Reported **probe slip onto upper heatsink** while discharging screws **1–2** (hard tick) — consistent with damaged pass MOSFET.

**GG-PRE:** Continuity proves board is **not** a dead short. Cold netlist matches **SRPP / mu-follower** (V1/V2 → V3). **Do not** add clip-lead resistors to the preamp (cancelled false “missing Ra” diagnosis).

**Safety:** Up to **400 V** stored in 400 V caps. Discharge to **&lt;5 V** before cold checks. **One hand** when live. PRE disconnected for PSU tests unless noted.

---

## VDC-OUT screw numbering (**C**)

Top → bottom silk: **`+` `−` `+` `−`** = screws **1–4**.

| Screw | Silk | Strapped role | → GG-PRE |
|-------|------|---------------|----------|
| **1** | + | **+200 V** vs GND | `+200V` |
| **2** | − | **GND** midpoint | `GND` |
| **3** | + | **GND** midpoint | `GND` |
| **4** | − | **−200 V** vs GND | `−200V` |

DMM **−** on screw **2** or **3** (jumper fitted), **+** on screw **1** or **4** for rail volts.

Channel map on PCB: **Q1** / upper heatsink ≈ pair **A** (screws **1–2**); **Q2** / lower heatsink ≈ pair **B** (screws **3–4**). Bulk caps: **C1** (pair A), **C2** (pair B) — confirm polarity on your unit.

---

## Step 0 — Cold check (power off, discharged, PRE unplugged)

Compare **damaged channel (A / Q1)** vs **twin (B / Q2)**. Any **clear mismatch** flags the weaker part.

### 0A — Heatsink net (which channel was touched)

| Measure | Reading |
|---------|---------|
| Upper heatsink (Q1) → screw **1** | |
| Upper heatsink → screw **2** | |
| Upper heatsink → **C1** `+` | |
| Lower heatsink (Q2) → screw **4** | |
| Lower heatsink → **C2** `+` | |

### 0B — 2SK2700 Q1 vs Q2 (in-circuit; pinout G-D-S, face print, legs down — verify datasheet)

| Legs | Q1 (pair A) | Q2 (pair B) |
|------|-------------|-------------|
| G–S, red on G | | |
| G–S, red on S | | |
| G–D, both ways | | |
| D–S, both ways | | |

**Fail signature:** Q1 **G–S** low Ω vs Q2 high → replace **Q1**.

### 0C — Zener reference

| Part | Diode mode (both ways) — channel A | channel B |
|------|-------------------------------------|-----------|
| **CR1** (left D-V) / twin (right) | | |

### 0D — Resistors

| Ref | A side | B side |
|-----|--------|--------|
| **R3** / **R5** (220 Ω) | | |
| **R4** / **R6** (47 kΩ) | | |

### 0E — Bridges (HV-IN unplug if possible)

| | BR1 (4 diodes) | BR2 (4 diodes) |
|--|----------------|----------------|
| Diode 1 | | |
| Diode 2 | | |
| Diode 3 | | |
| Diode 4 | | |

### 0F — Bulk caps

| | C1 + to − | C2 + to − |
|--|-----------|-----------|
| Ω | not shorted | not shorted |

**Step 0 conclusion:** _____________________________________________

---

## Step 1 — Load test (PSU only, strap 2↔3↔HR-X `−` fitted)

Load: **~47 kΩ · ≥2 W** (e.g. two **100 kΩ 1 W** in parallel ≈ **4.3 mA**, **0.85 W** on +200). Use insulated clip leads; power on after clips are secure.

| Test | Load between | Measure (DMM − on GND) | Healthy | Measured |
|------|----------------|-------------------------|---------|----------|
| **A** | Screw **1** → GND | Screw **1** vs GND | **~200 V** | |
| **B** | GND → screw **4** | Screw **4** vs GND | **~−200 V** | |

- Only **A** sags → **pair A** fault confirmed (matches preamp +200 collapse).
- Only **B** sags → pair B fault (unlikely vs symptoms).
- Both sag → trafo / mains / both channels.

**Step 1 conclusion:** _____________________________________________

---

## Step 2 — Localize pair A (same load as step 1A if A failed)

| Check | Pair A (C1 / Q1) | Pair B (C2 / Q2) |
|-------|------------------|------------------|
| DC V across bulk cap (**raw**) | | |
| AC V ripple across bulk cap | | |
| AC V on HV-IN pins (same winding class) | | |
| Q **gate** vs GND (live, careful) | | |
| Q **source** vs GND | | |
| Heatsink temp (touch after 1 min) | | |

| Interpretation | Action |
|----------------|--------|
| Low raw + high ripple on A | **BR1** or **C1** |
| Raw OK, output sags | **Q1**, **R3/R4**, zener |
| Gate/source unlike Q2 | Same |

**Step 2 conclusion:** _____________________________________________

---

## Step 3 — Repair and re-test

| Fault found | Replacement (kit class) |
|-------------|-------------------------|
| Pass device | **2SK2700** (TO-220SIS, same as Q2); **Q1 as-built:** **STP3NK90ZFP** **2026-11-24** (900 V N-ch, G–D–S, insulated tab OK on heatsink) |
| HV bridge | **KBP307** |
| Bulk | **100 µF / 400 V** electrolytic |
| Axial boost | **RR23** class → **FR207** 2 A / 1 kV if open |
| Zener | **200 V · 5 W** (e.g. 2CW200) per [gg-psu-component-id.md](./gg-psu-component-id.md) |
| Resistors | **220 Ω**, **47 kΩ** as marked |

- [x] Part replaced: **Q1 → STP3NK90ZFP** (was **2SK2700 K2700 8S**)
- [ ] Repeat **Step 1** A and B — both **~200 V** under **~47 kΩ** load (PRE unplugged) — **not done**; PRE with tubes **+199 V** **2026-11-24**
- [ ] Repeat **Step 0B** if Q1 was replaced — G–S matches Q2 class — **optional** (Q2 still **K2700**)

**Step 3 done:** date **2026-11-24** (system re-test); Step **1** formal load log **pending**

---

## Step 4 — Only if Step 1 **passed** (PSU OK under load)

Preamp may be drawing excessive current.

Power on, **V1 only**, V2/V3 out. Measure **DC V** across:

| Element | Value | Current (if R known) |
|---------|-------|---------------------|
| **R5** (30 kΩ, V1 plate A) | | I ≈ V / 30 kΩ |
| 50 kΩ tail (V1 cathodes → −200) | | I ≈ V / 50 kΩ |

**Step 4 conclusion:** _____________________________________________

---

## Step 5 — System verify (PRE wired, all tubes)

| Point | At PSU vs GND | At PRE terminal |
|-------|---------------|-----------------|
| +200 | **+198 V** no load **2026-11-24** | **+199 V** all tubes in **2026-11-24** |
| −200 | **−203 V** no load **2026-11-24** | **−203 V** all tubes in **2026-11-24** |
| +12 | **~12.6 V** class (prior) | **~12.6 V** class (prior) |

**Pass:** each **~200 V** (±10 V), filament **~12.6 V**.

- [x] Pass date: **2026-11-24** (PRE terminal, tubes in during scope work)

---

## Step 6 — Scope retest

Follow [gg-scope-test.md](./gg-scope-test.md) Phase **B–C**:

- **×10** probe + **×10** scope on both channels.
- Measure gain **after pot** (`IN-R` / `IN-L` screw) vs **RCA OUT** — not RCA IN vs OUT (pot attenuates).
- Expect **~3–5×** (~12 dB), L ≈ R.

| Date | Vin (after pot) | Vout | Av |
|------|-----------------|------|-----|
| 2026-11-24 | RCA IN **~1.0 Vpp** (see scope log; not authoritative) | OUT **~2.2 Vpp** | **~2×** — remeasure at **`IN-L/R` screw** |

---

## Log snippet for BUILD §11

Copy when root cause is known:

```
| YYYY-MM-DD | 2 / 5 | +200 sags under PRE load; pair A load test → …; repaired …; rails OK; scope … |
```

---

[← BUILD.md §2.8](./BUILD.md#28-psu--200-v-sag-troubleshooting) · [GG-PRE schematic §4](./gg-pre-amp-schematic.md)