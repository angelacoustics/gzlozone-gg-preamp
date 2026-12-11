[← BUILD.md](./BUILD.md) · [Project home](./README.md)

# Phase 5.2 — first music listen

**Prerequisites (this build):**

- Idle hum **pass** on [gg-idle-hum.md](./gg-idle-hum.md) — **2026-12-09:** OUT **2 mV AC / 1 mV DC** both channels, inputs shorted, star on.
- Rails with tubes: **+198 / −203 V**, **+12 ≈ 12.61 V** (same session).
- Scope sanity **optional:** [gg-scope-test.md](./gg-scope-test.md) — clean **~4.3 Vpp** 1 kHz out, **~3–4×** gain; **Phase C** (`IN-L/R` screw per channel, CH2 off) still **optional**.

**Do not** add resistors or clip leads to the GG-PRE board.

---

## Before power-on

Remove **input shorting plugs** (or short wires) so the source can feed the preamp.

| Check | Done |
|-------|------|
| **Power amplifier master / volume at zero** (or amp off) | [ ] |
| **Speakers** disconnected or amp off — you are listening at **line out** first | [ ] |
| **One** line source only (CD player, streamer, phone+dongle, etc.) | [ ] |
| **No** PC USB audio + separate analog ground on first pass (avoids ground loops) | [ ] |
| Every **RCA body** clear of chassis metal (no second ground bond) | [ ] |
| **`IN_GND` → ★** star strap fitted | [ ] |
| Cables: source **L/R** → matching **IN L / IN R** | [ ] |

**Power order:** turn **preamp on first**, wait **~1–2 min** for heaters; then bring the **power amp** up only if you use it later in this session.

**Volume:** Alps pot starts about **9 o’clock**; raise slowly. If anything buzzes or thumps at turn-on, pot stays down until tubes settle.

---

## Listen pass A — line out only (recommended first)

Use **headphones on a separate line amp**, **active monitors**, or scope/high-Z only — or run **RCA OUT → power amp** with amp volume **very low**.

| Item | L channel | R channel | Notes |
|------|-----------|-----------|-------|
| Idle hiss/hum (pot up slightly, **pause** on source) | | | Expect quiet after idle meter pass; note if hum returns |
| Music level at **~9 o’clock** | | | |
| Music level at **~12 o’clock** | | | Stop if distortion or harsh clipping |
| **L/R swap** at **inputs** — image follows cable | [ ] | | Confirms jack labels |
| Pot smooth, no crackle sweeping volume | [ ] | | Mechanical + contact |

**Subjective quiet (1 = loud hum, 5 = silent):** L _____ R _____

**Date:** ___________

---

## Optional — power amp + speakers

Only after line-out listen is acceptable.

| Check | Done |
|-------|------|
| Amp input sensitivity OK for **~1–2 V RMS** class line (do not start at full crank) | [ ] |
| Amp volume **minimum** before preamp pot rises | [ ] |
| Same star / RCA clearance rules | [ ] |

Note hum/buzz vs bench (often interconnect or amp ground, not preamp alone).

---

## If something is wrong

| Symptom | Try first |
|---------|-----------|
| Loud hum returns, nothing else changed | Re-check RCA bodies vs chassis; [gg-idle-hum.md](./gg-idle-hum.md) step 3 |
| One channel dead or very low | Swap source cable; swap tubes **V1 ↔ V2** (power off, cooled) |
| Distortion only at high pot | Normal for hot source — lower pot or source level |
| Buzz with PC USB source | Different source or galvanic isolator; one ground path |
| **+200** sag / weak both channels | [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md) — not PRE resistor mods |

---

## Optional follow-ups (not required for first listen)

- [ ] [gg-scope-test.md](./gg-scope-test.md) **Phase C** — per-channel `IN-L/R` screw gain, **JDS6600 CH2 off**
- [ ] Formal PSU **~47 kΩ** load test, PRE unplugged — [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md) Step 1
- [ ] Log results in [BUILD.md §11](./BUILD.md#11-build-log-fill-in-as-you-go) and [BUILD.md §5.4](./BUILD.md#54-record-final-settings)

---

[← BUILD.md §5.2](./BUILD.md#52-line-source) · [gg-scope-test.md](./gg-scope-test.md) · [gg-idle-hum.md](./gg-idle-hum.md)