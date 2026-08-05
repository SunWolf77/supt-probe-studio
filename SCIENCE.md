# SUPT Probe Studio — Science deepen log

**Date:** 2026-08-05  
**Operator:** frozen α = 0.01, alternate branch (geometric |U|)  
**Theory:** Sheppard’s Universal Proxy Theory (Paul T. Sheppard, TXu 2-468-771)

## Principle

Paper catalogue numbers stay `paper_report` / `measurement`.  
Structure work is `independent_recompute` with **documented series construction**.

---

## Hemoglobin suite

| PDB | State | Role |
|---|---|---|
| **2HHB** | deoxy **T** | Fermi & Perutz 1.74 Å classic T |
| **1HHO** | oxy **R** | Shaanan 2.1 Å oxy (αβ ASU) |
| **1GZX** | oxy **T** | O₂ on all four haems, T quaternary |

### 2HHB deoxy T

| Series | d_ij | Regime | n |
|---|---:|---|---:|
| Paper baseline | 3.618 | VACUUM* | — |
| Full Cα path | **4.120** | VACUUM | 571 |
| Chain A (α₁) | **5.016** | VACUUM | 141 |
| Chain B (β₁) | **4.378** | VACUUM | 146 |
| Chain C (α₂) | **3.013** | SUB-FLOOR | 141 |
| Chain D (β₂) | **4.846** | VACUUM | 146 |
| Interface (min cross-chain) | **2.506** | SUB-FLOOR | 575 |
| Contacts ≤ 8 Å | **5.222** | VACUUM | 152 |
| B-factor cumulative | **3.190** | SUB-FLOOR | 575 |

\*paper construction ≠ Cα path

### T vs R (full Cα path)

| Structure | d_ij | Regime |
|---|---:|---|
| 2HHB deoxy T | 4.120 | VACUUM |
| 1HHO oxy R | **4.713** | VACUUM |
| 1GZX oxy T | **3.396** | SUB-FLOOR |

**Ordering:** oxy R > deoxy T > oxy T (this construction).

### 1HHO extras

| Series | d_ij |
|---|---:|
| Chain A (α) | 2.935 |
| Chain B (β) | 4.604 |
| Interface | 5.299 |
| B-factor | 3.588 |

---

## Methods

### Per-chain Cα path
Same-chain consecutive Cα Euclidean distances → cumulative path → probe.

### Interface (min cross-chain)
For each Cα, minimum distance to any Cα on another chain; cumulative walk of those minima.  
Contacts ≤ 8 Å: same but only distances ≤ 8 Å.

### B-factor
Cα temperature factor (+0.5 floor) in chain/residue order → cumulative path (dynamics proxy).

### T vs R
Identical Cα full-path pipeline on 2HHB / 1HHO / 1GZX public PDBs.

---

## Other independent recomputes

| Series | d_ij |
|---|---:|
| Odlyzko studio | 3.6184 |
| Primes 20k detrend | 2.5285 |
| Primes 20k raw | 2.9789 |
| SHA-256 chain | 2.3327 |
| Collatz stopping | 2.0579 |
| Tong–Choi MNLP | pending |

---

## Takeaways

1. **Per-chain:** same tetramer, d_ij spans ~3–5; α₂ (C) is the structure outlier under this metric.  
2. **Interface** is more coherent than backbone; **tight contacts** are not.  
3. **B-factor** tracks a different (SUB-FLOOR) address than geometry.  
4. **T vs R** moves d_ij under one operator — quaternary/ligand state is probe-visible without overwriting paper 3.618.  
5. Short n ⇒ exploratory; zeta remains the measurement-grade vacuum anchor.

## Reproduce

- PDBs: `data/pdb/2HHB.pdb`, `1HHO.pdb`, `1GZX.pdb`  
- Series: `src/lib/supt/series-data/`  
- Catalogue: filter Biology / Independent recompute → Run  
- In-app: **Science** tab  
