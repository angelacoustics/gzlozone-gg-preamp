[← GG-PRE index](./gg-pre/README.md) · [Project](./README.md)

# GZLOZONE / Zero Zone GG-PRE AMP — Reverse-Engineered Schematic

Stereo tube line preamp PCB, three× **12AU7**, bipolar HV **±200 V**, heaters **+12 V**. Reverse-engineered from board photos for the Marantz 7–related project (this board is a **grounded-grid / “GG” reference**, not a Marantz 7 circuit).

| | |
|---|---|
| **Board marking** | `GZLOZONE®` · `ZERO ZONE` · `GG-PRE AMP` |
| **PCB size (seller)** | 132 × 132 mm, 1.5 mm, ~50 µm Cu |
| **Tubes** | 3× 12AU7 (ECC82), B9A sockets |
| **Primary sources** | Component-side + solder-side photos; seller listings (FYFAudio / AliExpress item 32817540189) |
| **Topology lineage** | Chinese clone of Bruce Rozenblit / Transcendent Sound “Grounded Grid” line stage (CF → GG → CF, ±HV). Original published schematic is in *Audio Reality* (not reproduced here). |

**Confidence legend:** **C** = confirmed from silkscreen / clear photo · **I** = inferred from layout + known GG topology · **U** = unknown / conflicting photo reads — measure before building.

---

## 1. Topology summary

Each channel is a **cathode-follower input buffer** driving a **grounded-grid (common-cathode) gain stage**, then a **cathode-follower output buffer**, AC-coupled to the RCA/terminal output.

```
IN-x ──► [input CF] ──cathode-couple──► [GG gain] ──► [output CF] ──► Cout ──► OUT-x
              ▲                              │
              │         grid ≈ AC ground      │
              └──────── feedback (likely) ────┘
```

- **Non-inverting** overall (CF + GG both preserve phase).
- Seller / clone literature: ~**12 dB** gain, ~**300 Ω** Zout, bandwidth into the hundreds of kHz (Transcendent / listing claims).
- **±200 V** gives headroom for CF cathode loads to the negative rail without huge resistors to ground.
- Board has **no on-board rectifier** — expects [GG-PSU](./gg-psu/README.md) (AC→±200 V DC + 12 V heaters).

### Tube role map (inferred)

| Tube | Position (component side) | Role (**I**) |
|------|---------------------------|--------------|
| **V1** | Top-left, near `IN-R` | Right channel: input CF + GG gain (both triode halves) |
| **V2** | Top-right, near `IN-L` / power | Left channel: input CF + GG gain |
| **V3** | Center, above yellow film caps | Dual output CF (one half per channel) |

Alternative (less likely from layout): V3 holds both GG stages. **Not favored** — yellow output coupling caps sit at the V3 / bottom area.

---

## 2. Connectors

### Power — 4-pin screw terminal (right edge) **C**

| Pin (top → bottom) | Net | Notes |
|--------------------|-----|--------|
| 1 | **−200 V** | Negative HV rail |
| 2 | **+12** | Heater supply (~12–12.6 V DC class) |
| 3 | **+200 V** | Positive HV / B+ |
| 4 | **GND** | Common ground |

### Audio IN — 3-pin (top center) **C**

| Pin (left → right) | Net |
|--------------------|-----|
| 1 | **IN-R** |
| 2 | **GND** |
| 3 | **IN-L** |

### Audio OUT — 3-pin (bottom center) **C**

| Pin (left → right) | Net |
|--------------------|-----|
| 1 | **OUT-R** |
| 2 | **GND** |
| 3 | **OUT-L** |

---

## 3. 12AU7 pinout (standard)

| Pin | Function |
|-----|----------|
| 1 | Anode / plate section 1 |
| 2 | Grid section 1 |
| 3 | Cathode section 1 |
| 4 | Heater |
| 5 | Heater |
| 6 | Anode / plate section 2 |
| 7 | Grid section 2 |
| 8 | Cathode section 2 |
| 9 | Heater center tap |

Socket key / gap on V1 and V2: approximately **6 o’clock** (toward board bottom) on the component side **C**. V3 gap clock is **U** (reads conflict 6 vs 12 o’clock).

### Heater wiring **U — measure**

- Silkscreen **`+12`** implies intended **12.6 V series** heaters: one end of 4–5 string to `+12`, other to `GND`, pin 9 unused.
- Solder-side photos also show **thick bridging in the pin 4/5 region** on each socket, which can look like a **6.3 V parallel** hookup (4+5 tied, return on 9).
- **Do not assume either.** Continuity-check pins 4, 5, 9 to `+12` and `GND` on a physical board before applying power.

---

## 4. Per-channel schematic (netlist style)

Board ink resistors **R1–R14** **C** ([numbered photo](./pcb-photos/component-side-resistors-numbered.jpg)). Socket-level continuity **C** (2026-11-16/17, user meter, tubes removed). Topology is **mu-follower / SRPP stack**: V1/V2 dual triode + **V3** half as **cathode follower output** per channel — not “separate CF→GG→CF” with independent V3 −200 tails.

### Right channel (**V1** + **V3** pin 7/8) — continuity proven

Left channel: **V2** + **V3** pin 2/3 (**R6**, **R8**, **R10** mirror of **R5**, **R7**, **R9**).

```
IN-R ──► (input network R2 area) ──► grids pin 2 / pin 7

+200V ── R5 (30 kΩ) ──► V1 pin 1 (plate, section A)
       │
       └── V3 plate pin 1 & 6 (≈0 Ω to +200V) ──► output CF anodes

V3 pin 8 (cathode, OUT-R) ──┬── 1.0 µF CoutR ──► OUT-R  (AC only)
                            │
                            ├── R9 (3 kΩ) ──► V1 pin 6 (plate B)
                            └── R7 (10 kΩ) ──► V3 pin 7 (grid)

V1 pin 3 ↔ pin 8 (≈0 Ω) cathodes tied
    └── 50 kΩ class tail ──► −200V   (same net both cathodes)

V1 pin 6 → +200V reads OL with V3 removed — **expected**: B+ for plate B is
           through V3 (R9 → V3 cathode → V3 plate → +200V), not a second Ra on V1.

R11/R12 (20 kΩ): one end GND; R12 ties R10/V2 path to V3 pin 3; R11 on OUT-R network.
R13/R14 (100 kΩ): OUT L/R bleed / grid leak strings.
```

### Signal / DC flow (right channel)

```text
Audio:  IN-R → V1 (A+B) → drives V3 grid (R7) while V3 cathode is output node
        → CoutR → OUT-R

DC:     V1 section A: +200 ──30k── plate A ──triode── cathodes ──50k── −200
        V1 section B + V3: SRPP stack (R9 bias, R7 grid stop); V3 cathode DC
        referenced via R9/R10 to driver plates — **not** a separate V3 Rk to −200 on this PCB
```

### Shared / power

```
+200V ── Cdec+ ── GND     electrolytic; silkscreen 22µF-250V     C silk / U rail assign
−200V ── Cdec− ── GND     mate electrolytic                        I / U assign
+12   ── heaters V1,V2,V3 ── (GND or series return)                U
GND   ── IN/OUT center pins, ground pour                           C
```

### Functional block diagram (stereo)

```
      IN-R ──► V1 (12AU7, 2 sections) ──R7/R9──► V3 half (pins 7/8) ──CoutR──► OUT-R
      IN-L ──► V2 ──R8/R10──► V3 half (pins 2/3) ──CoutL──► OUT-L
                         V3 plates direct +200V
```

---

## 5. BOM table (photo-derived)

Assigned refs are for rebuild documentation only. Detailed band reads: [gg-pre-component-id.md](./gg-pre-component-id.md).

| Ref | Qty | Value | Notes | Conf |
|-----|-----|-------|-------|------|
| V1–V3 | 3 | 12AU7 / ECC82 | Ceramic B9A sockets on PCB | **C** |
| CoutR, CoutL | 2 | **1.0 µF ±5%** film, Un **250 V~** | ARCOTRONICS MKP C.4G; OUT coupling | **C** |
| CdecL, CdecR | 2 | Installed **10 µF / 450 V** | EPCOS B43588-S5106-T…; silk `22UF-250V` | **C** body / **C** silk |
| — | 1 | 4-pin screw terminal | Power | **C** |
| — | 2 | 3-pin screw terminal | IN, OUT | **C** |

### Resistors — R1–R14 (user confirmed, 2026-11-09)

Full table with estimated wattage: [gg-pre-component-id.md](./gg-pre-component-id.md). Resistor locations: [numbered board photo](./pcb-photos/component-side-resistors-numbered.jpg).

| Ref | Value | Est. power | Region |
|-----|-------|------------|--------|
| R1, R3 | 50 kΩ | ~2 W | Top, V1 / V2 |
| R2, R4 | 10 kΩ | ~1 W | Top, input / power |
| R5, R6 | 30 kΩ | ~2 W | Mid horizontal (V3) |
| R7, R8 | 10 kΩ | ~1 W | Mid |
| R9, R10 | 3 kΩ | ~1 W | Mid |
| R11, R12 | 20 kΩ | ~1 W | Above Cout L/R |
| R13, R14 | 100 kΩ | ~1 W | OUT L/R vertical string |

Numbering matches ink on the component-side overview photo.

---

## 6. Power, heaters, audio I/O (rebuild checklist)

| Item | Spec |
|------|------|
| B+ | **+200 V DC**, low current (seller PSU class ~50 mA HV) |
| B− | **−200 V DC**, similar current class |
| Heaters | **+12 V DC** (listing / silk); confirm series vs parallel on PCB |
| Ground | Single GND star/pour — bond IN/OUT/power GND; chassis star / 10 Ω / strap → [marantz-7-vs-gg-reference.md §5](./marantz-7-vs-gg-reference.md#5-star-grounding-deep-dive) |
| Input Z | Clone literature ~50 kΩ class (Transcendent); **U** on this PCB |
| Output | AC-coupled via 1.0 µF; Zout ~200–300 Ω (literature) |
| Gain | ~12 dB / ~×4–×6 (listings) |

**Safety:** ±200 V is lethal. Bleed electrolytics before probing. Observe polarity on Cdec (± rails).

---

## 7. Assumptions and uncertainties

1. **Topology** **C** (2026-11-17): V1/V2 dual triode + V3 **mu-follower / SRPP output** per channel; see §4. Seller “CF→GG→CF” literature is a functional analogue, not a 1:1 netlist.
2. **Pin map** **C** for right channel: V1 pin **6** → **R7** → V3 pin **7**; **R9** → V3 pin **8**; V1 pin **1** → **R5** → +200 V; cathodes **3+8** tied, **~50 kΩ** → −200 V. Left: V2 pin **6** → **R8/R10** → V3 pins **2/3**.
3. **Most resistor values** are not trustworthy from these photos alone.
4. **Heater series vs parallel** unresolved (`+12` silk vs apparent 4–5 bridging).
5. **Which electrolytic is on +200 vs −200** unresolved (both are HV rail filters **I**).
6. **Installed electrolytics** may be 10 µF/450 V on a 22 µF/250 V silk — rebuild either to silk or to measured parts.
7. **Feedback network** almost certainly present (gain figures imply local/global NFB) but resistor identification is **U**.
8. AliExpress page returned no usable BOM/schematic text in this environment; FYFAudio confirms ±200 V + 12 V and 3×12AU7 only.
9. This is **not** a Marantz 7 schematic — use it as a GG reference board in that project context.

### Recommended verification on a physical board

1. Continuity: heater pins 4/5/9 ↔ `+12` / `GND`.
2. Continuity: each electrolytic `+` pad ↔ `+200V` or `−200V`.
3. Ohmmeter every resistor; redraw BOM.
4. Trace IN → grid, GG plate → V3 grid, V3 cathode → Cout → OUT.

---

## 8. Companion visual

SVG schematic (one channel + shared power/heaters + stereo notes):

- [`gg-pre-amp-schematic.svg`](./gg-pre-amp-schematic.svg)

---

## 9. Source photos

- [pcb-photos/component-side.jpg](./pcb-photos/component-side.jpg)
- [pcb-photos/solder-side.jpg](./pcb-photos/solder-side.jpg)

Detailed visual pass: [gg-pre-pcb-reverse-engineering.md](./gg-pre-pcb-reverse-engineering.md)

---

[← GG-PRE index](./gg-pre/README.md) · [Project](./README.md)
