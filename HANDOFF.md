# Build status snapshot — Zero Zone GG kit

**Mains (this reference build):** Netherlands / EU **230 V, 50 Hz** — wire your trafo per [BUILD.md](./BUILD.md) if your mains differ.  
**Last updated:** 2026-12-11

Measured notes below come from one **GZLOZONE GG-PSU + GG-PRE** bring-up documented in this repository. **New builders:** use the **[published guide](https://angelacoustics.github.io/gzlozone-gg-preamp/BUILD.html)** or [BUILD.md](./BUILD.md) from Phase 0; this page lists what the reference unit already passed.

Optional: paste the block at the bottom into an AI assistant chat with this repo open locally.

---

## What this project is

**GZLOZONE GG-PSU + GG-PRE** (3× **12AU7**), **R20-TS4803A** trafo, **IEC + DPST**, **Alps** pot, **RCA** I/O. Authoritative guide: **[BUILD.md](./BUILD.md)**. Not a Marantz Model 7 clone.

---

## Build status (summary)

| Phase | Status |
|-------|--------|
| 0–1 Trafo / inlet | As-built in BUILD §1.0; **1.6 A Träge** interim fuse on blauw leg |
| 2 GG-PSU | **Q1 replaced 2026-11-24** (**STP3NK90ZFP** for **2SK2700**); no-load **+198 / −203 V**; PRE loaded **+199 / −203 V** — pair A **holds** with tubes. Formal **~47 kΩ** Step 1 load test (PRE unplugged) still **optional** for §2.8 sign-off. **[gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md)** · BUILD **§2.8** |
| 3 GG-PRE power | Wiring OK; tubes-out rails OK; **2026-11-24:** **+199 / −203 V** at PRE terminal with **V1–V3 in** during scope work |
| 4 RCA / pot / star | **Mostly done** — Method B **`IN_GND` → ★**. Strap-off was a measurement only. **Buy** a brass RCA pin spanner (3 notches) — [BUILD §1.3](./BUILD.md) |
| 5 Test / tune | Idle meter **pass** 2026-12-09. Scope **partial** (Phase C optional): **~4.3 Vpp** out, **~4×** div count, CH2 was on — retest with CH2 off if signing off scope. **Current:** [gg-music-listen.md](./gg-music-listen.md) Phase **5.2** — power amp **down**, pre first, pot ~9 o’clock. **Do not** mod PRE with clip resistors |
| 6 Chassis | Not started |

---

## Active fault

### PSU +200 sag — **resolved (2026-11-24)**

**Q1** (pair A) → **STP3NK90ZFP**; PRE loaded **+199 / −203 V** with all tubes.

### Idle hum on **both** outputs — **meter pass 2026-12-09**

Checklist: **[gg-idle-hum.md](./gg-idle-hum.md)**. Inputs were shorted for the 2026-12-09 meter pass. The “never shorted” note applied before that day.

| Observation | Interpretation |
|-------------|----------------|
| **OUT L 2.9 V / R 2.8 V AC** (DMM), **no DC** | Not normal. Expect **mV** only after a real input short |
| Nothing else connected | Not a power-amp ground loop |
| Loud noise at power-up, pot closed | Pot is **before** V1/V2. **V3 + 1 µF** still pass the hum |
| **2026-11-14** “no hum” | **Withdrawn.** Inputs were not shorted |
| **2026-11-25** strap off | OUT **~1.4 V AC**, volume down, inputs **open**. Not a fix. Put **`IN_GND` → ★** back |

Both channels match, so skip a one-channel output cap or one output tube. Shared path: **LT1085 filament rail** (BR3, C7/C8) or **audio GND**.

**Cause of the output voltage:** it was **AC, not DC**. One RCA body on the chassis put a second ground bond on the shared sleeve net, so both outputs read about **2.9 V AC** and **0 V DC**. Jack cleared 2026-12-08. Idle is now **1 mV DC / 2 mV AC**. The **1.4 V AC** with the generator on is the 1 kHz tone. **2026-12-09 meter pass:** inputs shorted, star on, pot down. **OUT L and OUT R: 0.001 V DC, 0.002 V AC.** `+12` **12.61 V DC**. Rails **+198.2 / −203 V DC**. The earlier ~2.9 V AC was with one RCA body touching the chassis; that jack is clear. Heater AC was not recorded.

**2026-12-09 scope (not signed off):** yellow IN **1.33–1.59 Vpp**, lumpy; cyan OUT **4.24–4.30 Vpp**, clean **1 kHz**. Ratio **~3×**. FNIRSI menus **1:1**. JDS6600 CH1 **1 kHz, 1 V**; **CH2 was on at 10 kHz, 5 V** — turn it off. Next pass: CH2 off, yellow ground clip on the signal sleeve, one channel then the other. Power amp still disconnected. Do not add resistors to the preamp board.

---

## PSU → PRE wiring (confirmed)

| PSU screw | → PRE (top→bottom) |
|-----------|-------------------|
| **1 (`+`)** | **+200V** |
| **4 (`−`)** | **−200V** |
| **HR-X `+`** | **+12** |
| **2+3+HR-X `−` junction** | **GND** (one wire) |

Screw map: **1 +**, **2 −**, **3 +**, **4 −** (top→bottom).

---

## Tubes (socket pin 1 = first hole clockwise from gap ~6 o’clock)

| Designation | Position |
|-------------|----------|
| **V1** | Top-left, near **IN-R** |
| **V2** | Top-right, near **IN-L** |
| **V3** | Centre (outputs); **pins 4↔9** bonded on PCB |

Heater: pin **5 → GND** all; **W202 ≈ 12.6 V**.

---

## Grounding

- **PE:** IEC + trafo geel-groen → chassis PE lug only.
- **Audio:** single strap **`IN_GND` → ★** (Method B). One RCA body had been touching the chassis; it is clear now. Idle outputs **1 mV DC / 2 mV AC** (2026-12-09, inputs shorted).

---

## Bench gear

- **JDS6600** · **FNIRSI-1014D** (×10 probes)
- **[gg-scope-test.md](./gg-scope-test.md)** · **[gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md)**

---

## Key files

| File | Use |
|------|-----|
| [BUILD.md](./BUILD.md) | Checklist + log §11; **§2.8** PSU sag |
| [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md) | +200 sag procedure |
| [gg-pre-amp-schematic.md](./gg-pre-amp-schematic.md) | SRPP netlist §4 |
| [gg-idle-hum.md](./gg-idle-hum.md) | **Current:** idle hum, both outputs |
| [gg-scope-test.md](./gg-scope-test.md) | 1 kHz scope after idle hum is in the mV range |
| [gg-music-listen.md](./gg-music-listen.md) | **Current:** first music listen (BUILD §5.2) |

---

## Safety

±200 V / 400 V stack can **kill**. Discharge PSU caps before internal work. One hand in pocket when probing HV.

---

## First message for new chat (copy/paste)

```
Continue the Zero Zone GG kit build. Published docs: https://angelacoustics.github.io/gzlozone-gg-preamp/

Read HANDOFF.md, BUILD.md, gg-psu-troubleshooting.md

Reference build status: Q1 replaced with STP3NK90ZFP (2026-11-24). Rails with tubes +198.2 / -203 V, +12 = 12.61 V. Idle hum fix: one RCA body had touched the chassis (second ground bond); after clearance idle 2026-12-09 was 0.001 V DC, 0.002 V AC with inputs shorted. Scope: ~4.3 Vpp 1 kHz out, ~4× division count. Phase 5.2: gg-music-listen.md. Do not add resistors to the preamp board.
```

---

[← Project home](./README.md) · [BUILD.md](./BUILD.md)