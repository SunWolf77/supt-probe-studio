# SUPT Probe Studio — Notion Package

**SUPT** = **Sheppard's Universal Proxy Theory**.

Ready-to-import layouts for SunWolf / SUPT vaults.  
**Release:** v0.1.0-probe-studio · 2026-08-05

Instrument: Probe Studio (Claims · Catalogue · Anchor · Probe Lab · Field · Atlas)  
Claim badges: shared `ClaimBadge` / `CLAIM_META` (Measurement, Independent recompute, …)

## Contents

| Path | Use |
|---|---|
| `csv/supt_domain_catalogue.csv` | Merge into Domain Catalogue database (22 rows) |
| `csv/psi_node_map_v2.csv` | ψ-Node map seed (17 nodes) |
| `templates/00_naming_lock.md` | Official expansion lock |
| `templates/01_hub_layout.md` | Instrument Hub structure |
| `templates/02_domain_catalogue_page.md` | Catalogue page layout |
| `templates/03_claim_hygiene.md` | Claim legend |
| `templates/04_database_property_schema.md` | DB property types |
| `templates/05_paul_cover_note.md` | Cover note for Paul |
| `templates/06_vault_cleanup_log.md` | Naming cleanup history |
| `markdown/` | Extra snippets if present |

## Import steps

1. Open **Fractal Cosmology & SUPT Vault** (or create Instrument Hub).
2. Create full-page database **SUPT Domain Catalogue**.
3. ⋯ → **Merge with CSV** → map columns from `supt_domain_catalogue.csv`.
4. Claim property options must match studio labels:
   - Measurement
   - Independent recompute
   - Paper report
   - Synthetic / live
   - Null control
   - Pending series
5. Paste templates into child pages (or use existing live Hub pages).
6. Keep vacuum floor **3.6125** and recompute **3.6184** as separate rows/claims.

## Live app pairing

Studio tabs ↔ Notion:

| Studio | Notion |
|---|---|
| Claims | Claim Hygiene + Naming Lock |
| Catalogue | Domain Catalogue DB |
| Anchor | Zeta Anchor Recompute Log |
| Atlas | Literature cards / source texts |

## Package archives

- `supt-probe-studio-notion-v0.1.0.tar.gz` — this folder  
- Full release notes: repo root `RELEASE.md`
