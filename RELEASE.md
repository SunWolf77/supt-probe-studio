# SUPT Probe Studio — Release notes

**Product:** SUPT Probe Studio  
**Theory:** Sheppard’s Universal Proxy Theory (SUPT)  
**Author credit:** Paul T. Sheppard · TXu 2-468-771  
**Instrument / package:** SunWolf77 / Ben Rowe · harmonic-ai-supt  
**Release tag:** `v0.1.0-probe-studio`  
**Package date:** 2026-08-05  

---

## What this is

A demo-ready **instrument layer** for SUPT:

| Tab | Purpose |
|---|---|
| **Claims** | L1 / L2 / L3 epistemic stack (shared ClaimBadge) |
| **Catalogue** | 22-domain floor map + live surrogates + nulls |
| **Anchor** | Published d_ij = 3.6125 vs independent recompute 3.6184 |
| **Probe Lab** | Frozen α = 0.01 geometric probe on any sequence |
| **Field Console** | Harmonic scores (STF / HFS / PRX / DDI / DMP) |
| **Atlas** | Literature claim separation |

**SUPT** = Sheppard’s Universal Proxy Theory.

---

## Publish checklist (Vercel / static deploy)

```bash
npm run typecheck
npm run build
```

Requirements:

- [x] Binds `0.0.0.0:8080` in dev (`startup.sh` / `npm run dev`)
- [x] `npm run typecheck` clean
- [x] `npm run build` succeeds (TanStack Start + nitro vercel preset on build only)
- [x] Claim hygiene: dual zeta floors, ClaimBadge on Catalogue / Claims / Atlas / Anchor
- [x] No overwrite of published vacuum floor 3.6125

---

## Notion package

See [`notion-package/`](notion-package/) and archive `supt-probe-studio-notion-v0.1.0.tar.gz`.

| Import | Path |
|---|---|
| Domain catalogue CSV | `notion-package/csv/supt_domain_catalogue.csv` |
| ψ-node map CSV | `notion-package/csv/psi_node_map_v2.csv` |
| Hub / hygiene templates | `notion-package/templates/` |
| Paul cover note | `notion-package/templates/05_paul_cover_note.md` |
| Naming | `notion-package/templates/00_naming_lock.md` |

---

## Paul walkthrough (90 seconds)

1. **Claims** — one rule: L1 numbers · L2 sources · L3 framework  
2. **Catalogue** — show a hit **and** SHA-256 null  
3. **Anchor** — published Measurement vs Independent recompute side-by-side  
4. **Probe Lab** — Coherent lattice → ~0  

Ask: which pending series (2HHB / Tong–Choi) should we land next?

---

## Constants (do not silently change)

| Symbol | Value | Claim |
|---|---|---|
| α | 0.01 | Frozen operator |
| Published d_ij | 3.6125 | Measurement |
| Recompute d_ij | 3.6184 | Independent recompute |
| Published \|U\| | 0.0269 | Measurement |
| Z₀ | 376.73 Ω | Constant / source |

---

## Out of scope for v0.1

- Operational R⁻¹ from Sheppard Equation in probe code  
- ψ-nodes as Catalogue measurements  
- RH “solved by d_ij” language  
- Overwriting published floor with recompute  

---

## Archives

- `.vercel/output` — production build (after `npm run build`)  
- `release/supt-probe-studio-release-v0.1.0.tar.gz` — source-oriented release bundle  
- `release/supt-probe-studio-notion-v0.1.0.tar.gz` — Notion import kit  
