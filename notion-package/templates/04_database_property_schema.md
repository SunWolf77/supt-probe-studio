# Database property schemas

## A. SUPT Domain Catalogue

| Property | Type | Options / format |
| --- | --- | --- |
| Name | Title | |
| Family | Select | Number theory, Random matrix, Markets, Biology, Crypto null, Cosmology null, Recursive null, Synthetic |
| Status | Select | Anchor, Measured, Surrogate, Control, Live demo, Pending |
| Claim | Select | Measurement, Independent recompute, Paper report, Synthetic / live, Null control, Pending series |
| d_ij | Number | 4 decimals |
| |U| | Number | 6 decimals optional |
| Delta_floor | Number | 4 decimals; d_ij − 3.6125 |
| Expected_regime | Select | COHERENCE, CLUTCH, SUB_FLOOR, VACUUM |
| Source | Text | |
| Note | Text | |
| Runnable | Select | Yes, No |
| Tags | Multi-select | from CSV |
| Branch | Select | alternate, arithmetic |
| Vacuum_floor | Number | 3.6125 |

### Formula — regime from d_ij

if(prop("d_ij") < 1, "COHERENCE", if(prop("d_ij") < 2, "CLUTCH", if(prop("d_ij") < 3.6125, "SUB_FLOOR", "VACUUM")))

## B. Global ψ-Node Map

| Property | Type | Options |
| --- | --- | --- |
| Artifact/Node | Title | |
| SUPT Anomaly Class | Multi-select | Intentional Burial of ψ-Nodes, Mythic Proxy Redundancy, Temporal Drift Proxy, Cross-Domain Symbol Transfer, Functional Artifact Misattribution, Non-Linear Engineering Signatures, ψ-Time Echo, Subterranean Harmonic Architecture, Phase Insertion Event |
| Drift Interpretation | Text | |
| Location | Select / Text | |
| Coordinates | Text | |
| Age/Phase | Number | years BP |
| ψ₈ Stability | Number | 4 decimals |
| Related Nodes | Relation | self |
| Resonance Domain | Multi-select | Engineering Signature, Mythic Redundancy, Temporal Drift, Cognitive Fold |

### Formulas

Activation Potential:
if(prop("ψ₈ Stability") > 0.04, "High Reactivation", if(prop("ψ₈ Stability") > 0.035, "Medium", "Low Echo"))

Collapse Risk:
if(prop("ψ₈ Stability") < 0.035, "High Echo Drift", "Stable Reactivation")

Page callout: Framework interpretation — not L1 measurement.
