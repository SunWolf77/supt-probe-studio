# Claim Hygiene Legend

| Badge | Meaning | Allowed sources |
| --- | --- | --- |
| Measurement | Probe output on specified public data | Zeta Anchor published; studio recompute |
| Independent recompute | Same operator, independent pipeline | Stirling θ + geometric |U| |
| Paper report | Value in SUPT catalogue / paper, not re-run here | §4.2 domain table |
| Synthetic / live | Browser generator — regime demo only | Probe Lab / Catalogue Run |
| Null control | Should not invent structure | Collatz, SHA, raw primes, Pantheon |
| Pending series | Slot reserved; no number faked | 2HHB, Tong–Choi |
| Source text | What textbooks establish | Spiegel, Jauncey & Langsdorf |
| Framework claim | SUPT identification (falsifiable) | Medium-reading claim §5 |

## Floor constant

- Canonical (published): d_ij = 3.6125, |U| = 0.0269
- Independent recompute (2026-08-05): d_ij = 3.6184, |U| = 0.026825
- Do not overwrite the published constant; report both.

## Operator (frozen)

α = 0.01
tail_n = max(50, 0.2 N)
g_norm = z-score of consecutive gaps
C = EMA of cos(2π g_norm)
alternate branch: |U| = geometric mean of |C| over tail
d_ij = −ln|U|

Fixed 2025-01-20. No free parameters.

## Do / Don't

- Do show nulls next to hits
- Do mark surrogates as synthetic
- Don't call live Wigner "Odlyzko zeros"
- Don't present Sheppard Equation as operational R⁻¹ until specified
- Don't claim RH is solved by d_ij
