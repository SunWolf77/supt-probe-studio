# SUPT Probe Studio

**Sheppard’s Universal Proxy Theory (SUPT)** — instrument layer for the frozen geometric coherence probe.

- **Theory / credit:** Paul T. Sheppard · TXu 2-468-771  
- **Instrument package:** SunWolf77 / Ben Rowe  
- **Release:** `v0.1.0-probe-studio`

## What it is

A demo-ready app to:

| Tab | Purpose |
|---|---|
| **Claims** | L1 instrument / L2 literature / L3 framework |
| **Catalogue** | Domain floor map + live / independent recomputes |
| **Anchor** | Published vacuum floor **3.6125** vs recompute **3.6184** |
| **Probe Lab** | Run α = 0.01 on any ordered sequence |
| **Field Console** | Harmonic prompt scores (product seed) |
| **Atlas** | Literature claim separation |
| **Science** | Independent recomputes (zeta, primes, hemoglobin suite) |

**Claim hygiene:** paper numbers are never silently overwritten. Badges: Measurement · Independent recompute · Paper report · Null control · …

## Quick start

```bash
npm install
npm run dev        # http://localhost:8080
npm run typecheck
npm run build      # Vercel/nitro production output
```

## Deploy (Vercel)

This project builds with `nitro({ preset: "vercel" })` on `npm run build`.

1. Push this repo to GitHub (already set if you cloned it).
2. [vercel.com/new](https://vercel.com/new) → **Import** this repository.
3. Framework: leave defaults (Vite / detected). Build command `npm run build`, output handled by Nitro Vercel preset.
4. Deploy → share the URL.

No special env vars required for the core probe UI.

## Docs

- [`RELEASE.md`](./RELEASE.md) — ship checklist + Paul walkthrough  
- [`SCIENCE.md`](./SCIENCE.md) — independent recompute log (incl. 2HHB / 1HHO / 1GZX)  
- [`notion-package/`](./notion-package/) — Notion import kit  

## Constants (do not silently change)

| Symbol | Value | Claim |
|---|---|---|
| α | 0.01 | Frozen operator |
| Published d_ij | 3.6125 | Measurement |
| Recompute d_ij | 3.6184 | Independent recompute |

## License / attribution

SUPT theory and Zeta Anchor credit: **Paul T. Sheppard**.  
This repository is an **instrument / recompute studio**, not a replacement for the primary SUPT papers.
