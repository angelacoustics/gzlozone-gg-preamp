[← BUILD.md](./BUILD.md) · [Project home](./README.md)

# Idle hum — both outputs

Working checklist for the hum that has been present whenever this preamp is powered. Do this **before** [gg-scope-test.md](./gg-scope-test.md) Phase C. No parts change on the first pass except putting the star strap back.

**There is no quiet baseline.** Inputs were not shorted until 2026-12-08. BUILD §5.1 “no hum” on 2026-11-14 is withdrawn.

## Cause of the voltage on the outputs

There was **no DC fault**. Every output reading before the fix was **AC**, with the meter on DC at about **0 V**. The **~2.9 V** (star on) and **~1.4 V** (star lifted, inputs open) were AC.

**Cause:** one RCA body was touching the chassis. The sleeves were already on the board ground (0.2 Ω), and the star strap was a second connection of that same ground to the chassis. The jack body made a third path, at the panel. Hum current in the chassis then showed up as volts of AC between every output centre pin and its sleeve. Both channels share that ground, so both jacks read the same. It was not a leaky 1 µF coupler, not one half of V3, and not the heater rail: those parts were not changed, and after the jack was lifted off the panel the idle output fell to **1 mV DC** and **2 mV AC**.

The later **1.4 V AC** with the generator connected is a different number. It is the **1 kHz** test tone (about **4 Vpp** on the scope). It is not the hum.

## Already measured (not the retest)

| Fact | Detail |
|------|--------|
| Power-up blast, volume fully down | Alps is **before** V1/V2. V3 and the 1 µF output caps stay live |
| OUT AC, nothing else connected | **~2.9 V L / ~2.8 V R** with `IN_GND` → ★, **no DC** |
| Strap off | **~1.4 V AC**, volume down, **inputs open**. Not a fix. Not a retest |
| Both channels together | Not one output cap, one bleed (R13/R14), or one output tube |
| HV, tubes in | **+199 / −203 V** |

Heaters are **series 12.6 V**, pin **5 → GND** on every socket ([BUILD.md](./BUILD.md) §3.1). Not 6.3 V, not pins 4+5 tied, not a 7812. Filament path ([gg-psu-schematic.md](./gg-psu-schematic.md)): **BLU 14 V → BR3 (KBP307) → C7+C8 (4700 µF/25 V) → U1 LT1085 → PRE `+12`**. Measure that rail at the **`+12` and `GND` screws**. Pins 1 and 6 are anodes. Do not probe them.

## Safety

±200 V can kill. Power amp and speakers stay disconnected. Scope probe stays **×10**. Do not put it on tube pins or HV nodes. Before ohms or an underside look: mains plug out, PSU electrolytics discharged. One hand clear of the chassis on any live check.

## 1. Star back on (unplugged)

- [x] Refit **one** conductor: **`IN_GND` → ★**, lug on bare metal. Leave it on for every later step. *(2026-12-07)*
- [x] No second audio-to-chassis wire. PE (geel-groen) stays on the IEC / transformer lug. OUT sleeves do not get their own chassis screw. *(2026-12-07, as checked)*

## 2. Look, do not reflow (plug out, caps bled)

Dull, balled, or cracked joints only. Do not reflow until the electrical checks name the area.

- [x] PRE: tube sockets, especially **V3**, IN/OUT screw terminals, RCA ground pads, star lug *(2026-12-07, looked OK)*
- [x] PSU: **LT1085** joints, **C7/C8**, **BR3**, replaced **Q1** heatsink joints *(2026-12-07, looked OK)*

## 3. Continuity (still unplugged)

Black lead on the PRE **`GND` screw**.

| Check | Expect | Reading |
|-------|--------|---------|
| Each **OUT** sleeve → `GND` | ~0 Ω. Open or tens of ohms: do not trust a later voltage on that jack | **0.2 Ω** each *(2026-12-07)* |
| Each **IN** sleeve → `GND` | ~0 Ω | **0.2 Ω** each *(2026-12-07)* |
| `IN_GND` → ★ | ~0 Ω, and only that one audio wire on the bolt | **0.2 Ω** *(2026-12-07)* |
| RCA bodies vs chassis metal | Clear. Sleeves reach the chassis only through the strap | **Pass** *(2026-12-08)*. One jack had been touching the panel; now clear. Strap refitted |

**0.2 Ω** is a real connection (lead resistance). Sleeves are on board ground. A floating jack ground is ruled out.

**2026-12-08.** With the star lug lifted, sleeve-to-bare-chassis was still about **0.1 Ω** on every RCA. One jack body was touching the chassis. That single extra bond put the whole ground net on the panel. The jack is now clear of the chassis. Sleeve-to-bare-chassis with the strap lifted is **open**. The star lug is **back on**. Check passed.

## 4. Short both inputs (still unplugged)

Volume fully down only parks the wiper. The jack centre stays open. Unplug the generator and any source first.

- [ ] Two RCA plugs with centre soldered to the sleeve (no resistor), one in **IN L** and one in **IN R**. Keep each plug shell off the metal panel.
- [ ] Or one short wire per IN jack, centre lug to **that jack’s** sleeve. Do not join the two centres and leave the sleeves out.

Confirm, power still off:

| Check | Expect | Reading |
|-------|--------|---------|
| IN L centre → IN L sleeve | ~0 Ω | **0.1 Ω** *(2026-12-08)* |
| IN R centre → IN R sleeve | ~0 Ω | **0.1 Ω** *(2026-12-08)* |
| Pot fully counter-clockwise: `IN-L` screw → `GND` | a few ohms on a low range | **1.7 Ω** *(2026-12-08)*. An earlier **0.L** was the wrong terminal |
| `IN-R` screw → `GND` | a few ohms on a low range | **1.7 Ω** *(2026-12-08)* |

The `IN-L` screw is on the GG-PRE board, not on the rear jack. Green 3-pin block, **top centre**, component side, with the 4-pin power connector on the right edge. Left to right the screws are **IN-R**, **GND**, **IN-L**. `IN-L` is the right-hand screw, the one toward V2 and the power connector. The wire on it is the left-channel pot wiper.

**2026-12-08:** the first **0.L** readings were the wrong terminal. On the correct 3-pin block, both wipers read **1.7 Ω** to `GND` with the pot fully down. Step 4 passes. Section 5 is next. Power amp and speakers stay disconnected.

## 5. Meter pass

Star on, shorts in, pot fully counter-clockwise, tubes warm about two minutes, no generator, no power amp. Black lead on GND. **DC first, then AC.**

| Point | Expect if healthy | DC | AC |
|-------|-------------------|----|----|
| PRE `+12` → `GND` | DC ~**12.6 V**, AC ~**0.00 V**. **≥ 0.5 V AC** fails the heater rail | **12.61 V DC** *(2026-12-09)*. AC not recorded | |
| Rear **OUT L** jack: centre pin → outer ring of that same jack | **0 V DC**, well under **~50 mV AC** | **0.001 V** | **0.002 V** |
| Rear **OUT R** jack: same, on the other output jack | same | **0.001 V** | **0.002 V** |
| `+200` → `GND` (optional) | DC already known. More than a few tens of mV AC on **both** rails can hum both channels | **198.2 V DC** | |
| `−200` → `GND` (optional) | same | **−203 V DC** | |

The OUT rows are the **rear output RCA holes**, the pair that goes to the power amp. Leave them empty. They are not the green screws on the board, and they are not the input jacks you shorted.

On one output hole, one probe touches the **pin in the middle**. The other probe touches the **outer metal ring of that same hole**. Then move both probes to the other output hole. The jack whose centre wire lands on the board’s **OUT-L** screw (bottom 3-pin block, right-hand screw, next to **OUT GND**) is the left channel.

**2026-12-09 pass.** Inputs shorted, star on, the RCA body that had been touching the chassis is clear. Both outputs **1 mV DC** and **2 mV AC**. Heater **12.61 V DC**. Rails **+198.2 / −203 V DC**. Idle output is in the millivolt range. Heater **AC** was not written down; the output readings already show it is not putting volts on the jacks.

Do not turn **W202** in this pass.

## 6. Branch — stop at the first failed row

One change at a time. Speakers stay off until idle AC is in the millivolt range.

**Heater AC ≥ 0.5 V.** Scope PRE `+12`, AC coupled, ground clip on PRE `GND`, **5 or 10 ms/div**.

- **100 Hz** (two bumps per mains cycle) → unplug, discharge, diode-check **BR3**, inspect **C7/C8**. Do not swap the LT1085 until the raw side is known.
- **50 Hz only** on the heater rail → ground / heater-cathode. Use the clean-heater branch.
- Heater **DC** far from 12.6 V → stop and record it. Do not turn W202 until the ripple is understood.

**Heater AC ≈ 0, both OUT jacks still volts of AC, still no DC.** Scope one OUT centre, ground on that OUT sleeve, **5 ms/div**. Then the same probe on the `IN-L` and `IN-R` screws, pot still at minimum.

- **50 Hz**, IN screws quiet, OUT loud → after the pot: **V3** or the output wiring.
- **50 Hz on the IN screws too** → common audio reference. Then one change and repeat section 5: confirm no extra chassis bond, then rotate the trafo **90°**, then increase PSU-to-PRE spacing. The 10 Ω sleeve experiment (Method A, [BUILD.md](./BUILD.md) §5.3) waits until those three are logged.
- Fast fuzz → **20–50 µs/div**. If it is oscillation, speakers stay off.

**DC or AC on one channel only** → that channel’s output capacitor, its ground resistor, or its half of V1/V2. Do not start there while both channels match.

**Sleeve-to-GND was open** → rewire that sleeve to `OUT GND` only, repeat section 3, no extra chassis screw.

## Bring back

| Heater DC | Heater AC | OUT L DC | OUT L AC | OUT R DC | OUT R AC | Scope (50 Hz / 100 Hz / fuzz) | IN screws quiet? |
|-----------|-----------|----------|----------|----------|----------|-------------------------------|------------------|
| | | | | | | | |

---

[← BUILD.md](./BUILD.md) · [gg-scope-test.md](./gg-scope-test.md)
