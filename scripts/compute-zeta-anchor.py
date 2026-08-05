#!/usr/bin/env python3
"""Compute SUPT vacuum floor from Odlyzko zeros6 (first ~2e6 zeros)."""
from __future__ import annotations
import math
import json
import time
from pathlib import Path

ZEROS_PATH = Path("/workspace/data/odlyzko/zeros6")
OUT_PATH = Path("/workspace/data/odlyzko/anchor_result.json")
ALPHA = 0.01
TAIL_FRAC = 0.2
TAIL_MIN = 50
EPS = 1e-12

def load_zeros(path: Path, n: int | None = None) -> list[float]:
    xs: list[float] = []
    with path.open() as f:
        for line in f:
            s = line.strip()
            if not s:
                continue
            xs.append(float(s))
            if n is not None and len(xs) >= n:
                break
    return xs

def riemann_siegel_theta(t: float) -> float:
    """Riemann–Siegel theta via Stirling (accurate for t ≳ 10)."""
    # θ(t) = Im log Γ(1/4 + i t/2) − (t/2) log π
    # Stirling asymptotic:
    # θ(t) ≈ (t/2) log(t/(2π)) − t/2 − π/8 + 1/(48t) + 7/(5760 t^3) + ...
    if t <= 0:
        return 0.0
    return (
        0.5 * t * math.log(t / (2.0 * math.pi))
        - 0.5 * t
        - math.pi / 8.0
        + 1.0 / (48.0 * t)
        + 7.0 / (5760.0 * t ** 3)
    )

def unfold_N(t: float) -> float:
    """Smooth zero-counting function N(t) ≈ 1 + θ(t)/π."""
    return 1.0 + riemann_siegel_theta(t) / math.pi

def unfold_theta_over_pi(t: float) -> float:
    return riemann_siegel_theta(t) / math.pi

def local_unfold_spacings(heights: list[float]) -> list[float]:
    """Cumulative local unfolding: s_n = (t_{n+1}-t_n) * ρ(t_n), ρ=log(t/2π)/(2π)."""
    out = [0.0]
    x = 0.0
    for i in range(len(heights) - 1):
        t = heights[i]
        rho = math.log(t / (2.0 * math.pi)) / (2.0 * math.pi) if t > 2 * math.pi else 1.0
        s = (heights[i + 1] - t) * rho
        x += max(s, 1e-15)
        out.append(x)
    return out

def zscore(gaps: list[float]) -> list[float]:
    n = len(gaps)
    mu = sum(gaps) / n
    var = sum((g - mu) ** 2 for g in gaps) / (n - 1) if n > 1 else 1.0
    sigma = math.sqrt(var) if var > 0 else 1.0
    return [(g - mu) / sigma for g in gaps]

def mad_normalize(gaps: list[float]) -> list[float]:
    """Alternate branch: median / MAD scale (robust)."""
    s = sorted(gaps)
    n = len(s)
    med = s[n // 2] if n % 2 else 0.5 * (s[n // 2 - 1] + s[n // 2])
    devs = sorted(abs(g - med) for g in gaps)
    mad = devs[n // 2] if n % 2 else 0.5 * (devs[n // 2 - 1] + devs[n // 2])
    scale = 1.4826 * mad if mad > 0 else 1.0
    return [(g - med) / scale for g in gaps]

def unit_mean_normalize(gaps: list[float]) -> list[float]:
    """Normalize to mean 1 then center: (g/mean - 1)."""
    mu = sum(gaps) / len(gaps)
    if mu == 0:
        return gaps
    return [g / mu - 1.0 for g in gaps]

def run_probe_on_norm(norm_gaps: list[float]) -> dict:
    C = []
    c = 0.0
    for g in norm_gaps:
        phase = math.cos(2.0 * math.pi * g)
        c = ALPHA * phase + (1.0 - ALPHA) * c
        C.append(c)
    N = len(C)
    tail_n = max(TAIL_MIN, int(TAIL_FRAC * N))
    tail = C[-tail_n:]
    mu = sum(abs(x) for x in tail) / len(tail)
    dij = -math.log(mu + EPS)
    mean_c = sum(C) / N
    return {
        "dij": dij,
        "mu": mu,
        "absU": mu,
        "meanC": mean_c,
        "n_gaps": N,
        "tail_n": tail_n,
    }

def run_on_sequence(seq: list[float], norm_fn) -> dict:
    gaps = [seq[i + 1] - seq[i] for i in range(len(seq) - 1)]
    norm = norm_fn(gaps)
    return run_probe_on_norm(norm)

def main():
    t0 = time.time()
    print("Loading zeros6…")
    heights = load_zeros(ZEROS_PATH)
    print(f"  loaded {len(heights):,} zeros in {time.time()-t0:.1f}s")
    print(f"  first={heights[0]}, last={heights[-1]}")

    # Use first 2_000_000 as paper states
    n_use = min(2_000_000, len(heights))
    heights = heights[:n_use]
    print(f"  using first {n_use:,}")

    t1 = time.time()
    unfolded_N = [unfold_N(t) for t in heights]
    unfolded_th = [unfold_theta_over_pi(t) for t in heights]
    unfolded_local = local_unfold_spacings(heights)
    print(f"  unfolding done in {time.time()-t1:.1f}s")
    print(f"  N-unfold first/last: {unfolded_N[0]:.6f} / {unfolded_N[-1]:.6f}")
    print(f"  local-unfold last: {unfolded_local[-1]:.6f}")

    variants = []
    for name, seq in [
        ("raw_heights", heights),
        ("unfold_N", unfolded_N),
        ("unfold_theta_pi", unfolded_th),
        ("local_spacings_cum", unfolded_local),
    ]:
        for nname, nfn in [
            ("zscore", zscore),
            ("mad", mad_normalize),
            ("unit_mean", unit_mean_normalize),
        ]:
            r = run_on_sequence(seq, nfn)
            label = f"{name} + {nname}"
            variants.append({"label": label, **r})
            print(f"  {label:40s}  d_ij={r['dij']:.6f}  |U|={r['mu']:.6f}  meanC={r['meanC']:.6f}")

    # Also: probe on unfolded gaps directly as the 'sequence' of successive spacings?
    # Paper says ordered positive sequence of unfolded zeros — cumulative positions.

    # Try first 100k / 500k / 1M / 2M for convergence
    print("\nConvergence (unfold_N + zscore):")
    for n in [10_000, 50_000, 100_000, 500_000, 1_000_000, 2_000_000]:
        if n > len(heights):
            break
        seq = [unfold_N(t) for t in heights[:n]]
        r = run_on_sequence(seq, zscore)
        print(f"  N={n:>8,}  d_ij={r['dij']:.6f}  |U|={r['mu']:.6f}")

    # Target check
    target = 3.6125
    best = min(variants, key=lambda v: abs(v["dij"] - target))
    print(f"\nClosest to 3.6125: {best['label']} → {best['dij']:.6f} (Δ={best['dij']-target:+.6f})")

    result = {
        "source": "Odlyzko zeros6 — first 2,001,052 zeros (using first 2e6)",
        "url": "https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros6",
        "n": n_use,
        "alpha": ALPHA,
        "target_dij": target,
        "target_absU": 0.0269,
        "variants": variants,
        "best": best,
        "elapsed_s": round(time.time() - t0, 2),
    }
    OUT_PATH.write_text(json.dumps(result, indent=2))
    print(f"\nWrote {OUT_PATH}")

if __name__ == "__main__":
    main()
