[← BUILD.md](./BUILD.md) · [Project home](./README.md)

# GG-PRE — optional scope + tone generator check

**Hardware:** Zero Zone **GG-PRE** + **GG-PSU**, 3× **12AU7**, Alps pot, RCA I/O, Method B star (`IN_GND` → ★).

**Gear (this build):** **JDS6600** signal generator + **FNIRSI-1014D** oscilloscope, two **×10** probes.

**Use when:** [BUILD.md §5.2a](./BUILD.md#52a-optional--scope--tone-generator) — after the idle-hum pass in [gg-idle-hum.md](./gg-idle-hum.md). That pass is **done (2026-12-09)** on the reference build: both outputs **2 mV AC / 1 mV DC** with inputs shorted. **Not** a generic 4S mu-follower workbook (different circuit and gain targets).

**Safety:** **±200 V** inside the chassis. For this test probe only **RCA jacks**, **IN/OUT screw terminals**, or **unloaded** line out. **Do not** probe tube pins, anodes, or PSU HV on a ×1 probe. Discharge PSU caps before any internal work.

**Before scope work:** If **+200 V** sags with tubes in, fix the PSU first ([gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md)). **Do not** add resistors to the GG-PRE board (no “clip-lead Ra” mods — the mu-follower SRPP wiring is correct).

**Prerequisite rails (tubes in):** **+200** and **−200** each **~200 V** at PRE; filament **~12.6 V**.

---

## Signal path (this kit)

```
JDS6600 ──► RCA IN (L or R) ──► Alps pot ──► IN-L / IN-R ──► GG-PRE ──► OUT-L / OUT-R ──► RCA OUT ──► scope
                    └── sleeves + pot ground ──► IN GND ──► one strap ──► ★ chassis star
```

Scope **ground clips** go to **audio return** at the **output** (RCA sleeve / `OUT GND` terminal) or the same ground node as the generator return — **not** a random PE bolt unless that is your audio star reference.

---

## Phase A — Generator sanity (unpowered preamp)

Prove the JDS6600 and scope before the amp is on.

| Setting | Value |
|---------|--------|
| JDS6600 | CH1 **ON**, **sine**, **1.000 kHz**; start amplitude low (~**0.10–0.20 V** display — confirm **mV pp** on scope) |
| FNIRSI | **RUN** (not STOP/waiting) |
| Timebase | **500 µs/div** or **1 ms/div** (for 1 kHz — not 50 µs/div) |
| CH1 | **1X** probe + **1X** scope, **AC**, **trigger Auto** on CH1 |
| Wiring | Gen **BNC shell** → probe **ground clip**; center → probe tip |

- [ ] Clean **1 kHz** sine visible on scope with **gen only** (preamp off).

---

## Phase B — Rule-outs (preamp on, tubes warm)

Prerequisites: star bond fitted, [gg-idle-hum.md](./gg-idle-hum.md) meter pass done, **no power amplifier** on output (scope = high-Z load only). **Variac not required** after successful bring-up; normal mains/DPST is fine. There is **no** 2026-11-14 quiet-idle baseline.

### B.1 Probe / scope attenuation (most common “fake low gain”)

| Check | CH1 | CH2 |
|-------|-----|-----|
| Probe switch | ×1 / ×10 | ×1 / ×10 |
| Scope channel atten | ×1 / ×10 | ×1 / ×10 |
| **Probe matches scope?** | [ ] Yes | [ ] Yes |

- **×10 probe + scope on ×1** → trace **10× too small** (looks like no gain).
- **×1 probe + scope on ×10** → trace **10× too large**.

For **in-circuit** measurements at RCA IN and OUT use **×10 probe + ×10 scope** on **both** channels unless you are deliberately on ×1 for a low-level check.

- [ ] Both probes compensated on scope cal output
- [ ] **AC coupling** on scope channels for signal at RCA (DC offset **U** on OUT until settled)

### B.2 Levels and controls

- [ ] Generator **50–150 mV pp** at **RCA IN** to start (raise only if output is clean and small)
- [ ] Alps pot **~9 o’clock**, increase slowly
- [ ] Drive **one channel at a time** (L or R); confirm cable goes to matching **IN** jack
- [ ] Record generator level used: __________ **mV pp**

### B.3 Grounding

- [ ] Scope ground clip on **OUT sleeve** / **`OUT_GND`** / same audio bus as gen return
- [ ] Avoid second chassis paths (e.g. PC USB + audio ground loops) on first pass

### B.4 Idle output

Do **[gg-idle-hum.md](./gg-idle-hum.md)** first. Volume fully down is **not** a shorted input. The pass/fail reading is star on, **both IN centres tied to their own sleeves**, then heater DC/AC and OUT DC/AC. Scope only on the branch that sheet names (100 Hz on `+12`, or 50 Hz / fuzz on OUT vs the `IN-L` / `IN-R` screws).

**Rough DMM vs scope:** **2.9 V RMS** sine ≈ **~8 Vpp** (not “2.9 Vpp”). A **2 Vpp** trace on scope is **~0.7 V RMS** — much smaller than **2.9 V RMS** on the meter.

| Idle check | Pass? | OUT L (AC) | OUT R (AC) | Scope @ OUT (describe / Vpp @ 50 Hz?) | Date |
|------------|-------|------------|------------|----------------------------------------|------|
| B.4 | [ ] | | | | |

**Phase B conclusion:** ______________________________________________________

---

## Phase C — Stereo pass (fill in)

**Conditions:** **1 kHz** sine, generator level per **B.2**, pot as noted, power amp **disconnected**. Match the probe switch to the scope menu on both channels. The **2026-12-09** photos are **1:1** on the scope and the volts match a **×1** probe. Leave them on **1:1**. A ×10 menu with a ×1 probe would show the output about ten times too large.

**Gain measurement (important):** The Alps pot sits **before** the board inputs. Measuring **RCA IN** vs **OUT** includes the pot. For **amp gain**, put the yellow probe on the **`IN-R` / `IN-L` screw** (wiper, after the pot) and the cyan probe on that channel’s **output jack**. Expect about **3–5×**. The 2026-12-09 division count was about **4×**.

### What to do, one channel at a time

Power amp disconnected. Shorting plugs out. Star lug on. Generator **CH2 off**. **CH1** sine, **1.000 kHz**, **1 V** (the level in the photos; the output was a clean sine, so do not raise it). Scope both channels **1:1**, **AC**, **1 V/div**, **500 µs/div**. Probe switches on **×1**. Yellow is the input probe. Cyan is the output probe.

The top green block on the board, component side, power connector on the right, reads left to right **`IN-R`**, **`GND`**, **`IN-L`**. `IN-L` is the right-hand screw. The bottom block reads **`OUT-R`**, **`GND`**, **`OUT-L`**.

**Left channel**

1. Plug the generator into the **left input jack** only.
2. Cyan tip on the **centre pin** of the **left output jack**. Cyan ground clip on the **outer ring of that same jack**. Leave cyan there.
3. Yellow tip on the **centre pin** of the **left input jack**. Yellow ground clip on the **outer ring of that same jack**. Count divisions. This number includes the volume pot.
4. Move only the yellow **tip** to the **`IN-L` screw**. Move the yellow **ground clip** to the middle **`GND` screw** of that same block. Count divisions again. Cyan divisions ÷ yellow divisions is the tube gain. About **4×** matches the last photos. About **3–5×** is the expected range.

**Right channel**

5. Move the generator to the **right input jack**.
6. Move cyan to the **right output jack**, tip on the centre pin, clip on that jack’s outer ring.
7. Yellow tip on the **right input** centre, clip on that jack’s ring. Count divisions.
8. Move the yellow tip to the **`IN-R` screw** (left-hand screw of the top block). Ground clip stays on the middle **`GND` screw**. Count again.

**Label check**

9. Leave the probes on one output. Swap the generator between the two input jacks. The output that moves should be the jack you think it is.

Write the four division counts (input jack and `IN` screw, for left and for right). A small number at the input jack with the volume down is the pot. The screw-to-output count is the one that matters.

| Channel | Vin (mV pp) @ point | Vout @ OUT (mV pp) | Vin probe location | Scope V/div IN | Scope V/div OUT | Notes |
|---------|---------------------|--------------------|--------------------|----------------|-----------------|-------|
| **L** | | | `IN-L` screw | | | Not separated on 2026-12-09 |
| **R** | | | `IN-R` screw | | | Not separated on 2026-12-09 |
| **Unlabeled** | **1330–1590** | **4240–4300** | Yellow, called IN. Not confirmed as the `IN` screw versus the RCA centre | **1 V/div, menu 1:1** | **1 V/div, menu 1:1** | **2026-12-09.** Ratio **2.7×** then **3.2×**. Cyan OUT clean **1 kHz**. Yellow lumpy. Generator CH1 **1 V** at **1 kHz**; CH2 was **on** at **10 kHz / 5 V** |

Optional: **Av ≈ Vout / Vin** (no fixed GG target — grounded-grid **12AU7** kit; sanity = clean sine, roughly similar L/R at same pot).

- [x] **OUT** shows **1 kHz sine** (not flat / rail) *(2026-12-09, cyan, both shots)*
- [x] No gross clipping at this level *(cyan sine clean, ~4.3 Vpp)*
- [ ] Swap **L/R** cables at input — output follows correct channel (labels OK)

| Cross-check | Expected |
|-------------|----------|
| Inputs shorted (centre to sleeve) and pot min | Quiet output — [gg-idle-hum.md](./gg-idle-hum.md), not the withdrawn 2026-11-14 “no hum” note |
| Unloaded scope only | Stable reading (no motorboating) |

**Phase C pass?** [ ] Yes [x] No — date: **2026-12-09**. Output sine is good and the ratio is about **3×**, but L and R were not logged apart, the yellow trace is lumpy, and the `IN` screw was not measured separately from the RCA centre. Probe menus stay **1:1** to match a **×1** probe. Do not switch this setup to ×10 or the volts become ten times too small.

---

## Phase D — If something fails

| Symptom | Try first |
|---------|-----------|
| OUT smaller than RCA IN | Normal at low pot — measure **after pot** (`IN-L/R` screw) vs OUT (**Phase C**) |
| **+200 V** low with tubes in | [gg-psu-troubleshooting.md](./gg-psu-troubleshooting.md) — PSU pair A load test, not PRE mods |
| Flat OUT, IN has sine | L/R wiring, pot wipers → **IN-L/R**, RCA centres vs sleeves |
| OUT tiny vs IN | Probe atten mismatch (**B.1**) |
| Clipped / fuzzy sine | Lower gen or pot; check **< 200 mV pp** in |
| Hum returns with gen connected | One ground reference; see [BUILD.md §5.3](./BUILD.md#53-hum-debug-if-needed) |
| **~V AC on OUT, pot min, gen off** | **[gg-idle-hum.md](./gg-idle-hum.md)** — short the inputs for real; heater rail before blaming one channel |
| Only one channel | Tube V1 vs V2, channel RCA, pot gang |

Do **not** open the preamp live on HV nodes for a first signal check.

---

## Log

| Date | Result | Vin/Vout notes |
|------|--------|----------------|
| 2026-11-24 | **Not stage gain** | **RCA IN → RCA OUT** only, pot fully clockwise, scope menus **1:1**. **~0.95–1.1 Vpp** yellow IN, **~2.1–2.3 Vpp** cyan OUT → **~2×**. Input trace distorted. This row is **not** the `IN-L` / `IN-R` screw gain. Superseded by the **2026-12-09** photos (~**3×**, same 1:1 setup). |
| 2026-11-24 | **Idle fault** — B.4 pending | **Nothing** on preamp (no amp, no gen). DMM **AC** on **OUT** sleeves: **L 2.9 V**, **R 2.8 V**; **no DC**. Unloaded → fault is **in preamp**, not interconnect loop. Scope run earlier same day was **driven** (gen on, pot **full**) — **not** an idle test. **Next:** B.4 scope @ **5 ms/div**, inputs shorted, pot **min**; compare **`IN-L/R` screw** vs OUT. |
| 2026-11-25 | Star A/B (informal) | **`IN_GND`→★ disconnected:** OUT **~1.4 V AC** (vs **~2.9 V** with strap). **Vol min**, **IN open**. Not a retest. |
| 2026-12-07 | Idle procedure | [gg-idle-hum.md](./gg-idle-hum.md). 2026-11-14 “no hum” withdrawn. Inputs never shorted. Hum always present when powered. |
| 2026-12-09 | **Scope, not signed off** | Photos in [pcb-photos/build/scope-2026-12-09/](./pcb-photos/build/scope-2026-12-09/). **JDS6600 CH1** sine **1.000 kHz**, amplitude **1.000 V**, offset 0. **CH2 also ON:** sine **10 kHz**, **5.000 V** — turn CH2 **off** before the next pass. **FNIRSI** both channels **1:1**, **AC**, **1 V/div**, **500 µs/div**. Same probe labels as 2026-11-24: **yellow = IN**, **cyan = OUT**. Shot A: yellow **1.59 Vpp** at **1.07 kHz** (lumpy), cyan **4.24 Vpp** at **1.00 kHz** (clean) → ratio **2.7×**. Shot B: yellow **1.33 Vpp** at **1.00 kHz** (still lumpy), cyan **4.30 Vpp** at **1.00 kHz** → ratio **3.2×**. Averages near 0 (**−40 mV** / **−20 mV**) because the channels are AC coupled. |

### 2026-12-09 reading

![FNIRSI shot A](./pcb-photos/build/scope-2026-12-09/fnirsi-shot-a.jpg)

![FNIRSI shot B](./pcb-photos/build/scope-2026-12-09/fnirsi-shot-b.jpg)

![JDS6600](./pcb-photos/build/scope-2026-12-09/jds6600.jpg)

- The **output is a clean 1 kHz sine**, about **4.3 Vpp** on screen, not clipped. That is a healthy line-level swing. It is not the old idle-hum fault.
- Both channels are **1 V/div**. Counting the sine itself, yellow is about **1 division** and cyan about **4 divisions**, so the gain is about **4×**. That is inside the **3–5×** range. The scope’s own peak-to-peak buttons read **1.33–1.59 V** and **4.24–4.30 V** (about **3×**) because the yellow lumps make the peak-to-peak taller than the clean part of the wave. The **2026-11-24 ~2×** figure was this same setup with a dirtier input trace. It was not a separate low-gain failure.
- The **yellow trace is not a fair Vin.** One shot counted **1.07 kHz** and both shots show a lumpy shape. The ratio moves from 2.7× to 3.2× because yellow’s Vpp moved, not because the output changed (**4.24** then **4.30 Vpp**). Clip the yellow ground lead to the same sleeve as the probe tip before calling the gain short.
- On-screen volts are the same order as the generator’s **1.000 V**. A ×10 probe with the scope left on **1:1** would have shown about **0.1 V**. These traces are not that error. The menus are **1:1**, so the probe switches need to be on **×1** to match. Do not multiply these Vpp numbers by 10.
- **Generator CH2 is on** at **10 kHz, 5 V**. It is not the sine on the scope, but it should be **off** so only the 1 kHz channel can reach a cable.
- Channel L versus R was not labeled on these shots. One more pass per channel, CH2 off, yellow ground clip fixed, still with the power amp disconnected.
- **DMM, same session:** outputs **no DC**, and **1.4 V AC** with the test signal connected. A **4 Vpp** sine is **1.4 V RMS** (4 ÷ 2.828 ≈ 1.4). The meter and the cyan trace are the same 1 kHz tone, not the idle hum (that was **2 mV** with the inputs shorted).

After pass, record in [BUILD.md §5.4](./BUILD.md#54-record-final-settings) and [BUILD.md §11](./BUILD.md#11-build-log-fill-in-as-you-go).

---

[← BUILD.md](./BUILD.md) · [GG-PRE](./gg-pre/README.md)