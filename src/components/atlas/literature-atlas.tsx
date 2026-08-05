import {
  BookOpen,
  CircleDot,
  Gauge,
  Hexagon,
  Radio,
  Waves,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClaimBadge } from "@/components/claims/claim-badge";
import type { StudioClaim } from "@/lib/supt/claims";
import { Z0_OHMS, Z0_SIGNATURE_DIJ, ZETA_VACUUM_FLOOR } from "@/lib/supt/constants";

const ENTRIES: {
  icon: typeof CircleDot;
  title: string;
  source: string;
  claim: StudioClaim;
  body: string;
  tags: string[];
}[] = [
  {
    icon: CircleDot,
    title: "Zeta-zero vacuum floor",
    source: "SUPT Zeta Anchor · Odlyzko catalog",
    claim: "measurement",
    body: `The frozen probe on the first 2×10⁶ unfolded non-trivial Riemann zeros returns d_ij = ${ZETA_VACUUM_FLOOR}, |U| = 0.0269 — the geometric address of maximal structured disorder. This is the empirical vacuum floor every other domain is compared against.`,
    tags: ["d_ij", "GUE", "anchor"],
  },
  {
    icon: Radio,
    title: "Fourth fundamental unit",
    source: "Jauncey & Langsdorf, M.K.S. Units (1940)",
    claim: "source_text",
    body: "Charge cannot be reduced to mass, length, and time. Setting the Coulomb constant to 1 hides a real dimensioned quantity — the same error as setting density = 1 and calling mass “length-cubed.” M.K.O.S. restores the ohm as the fourth base unit.",
    tags: ["substrate", "ohm", "M-L-T"],
  },
  {
    icon: Gauge,
    title: "Free-space impedance Z₀",
    source: "Jauncey & Langsdorf · SUPT catalogue",
    claim: "constant",
    body: `Z₀ = √(μ₀/ε₀) ≈ ${Z0_OHMS} Ω — a dimensioned property of the medium, not a pure number. SUPT domain catalogue records the 377-ohm signature near d_ij = ${Z0_SIGNATURE_DIJ}.`,
    tags: ["377 Ω", "ε₀", "μ₀"],
  },
  {
    icon: Waves,
    title: "Scalar as magnitude-bearing noun",
    source: "Spiegel, Vector Analysis (RPI, 1959)",
    claim: "source_text",
    body: "“A SCALAR is a quantity having magnitude but no direction.” A scalar field assigns such a magnitude to every point of a region. d_ij is a scalar in exactly this sense: a coordinate-free magnitude extracted from a sequence.",
    tags: ["scalar", "field", "magnitude"],
  },
  {
    icon: Hexagon,
    title: "Sheppard’s Equation",
    source: "Resonance-based collapse model",
    claim: "framework",
    body: "ψᵢ(Δt, Δφ, Δx) = ∇Φ ∘ R⁻¹(𝒫) — observable form as harmonic projection filtered through mismeasurement differentials in time, phase, and space. Integrates Dirac / Schrödinger / Heisenberg under SUPT proxy language.",
    tags: ["ψᵢ", "proxy", "collapse"],
  },
  {
    icon: BookOpen,
    title: "Harmonic AI agent path",
    source: "harmonic-ai-supt · SunWolf77",
    claim: "product_seed",
    body: "Stage 1 scoring engine (STF/HFS/PRX/DDI/DMP) is complete. Roadmap: active feedback, resonance memory, supthint LLM wrapper, archetypal field roles (Witness, Signal, Stillness, Return). This studio is the instrument layer that seed needs.",
    tags: ["agent", "roadmap", "field"],
  },
];

export function LiteratureAtlas() {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Literature & claim separation</CardTitle>
          <CardDescription className="max-w-2xl">
            SUPT carefully distinguishes what source texts establish (medium is
            real and dimensioned) from the framework claim (the probe reads that
            medium). Both appear here — labeled, not conflated.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 text-xs text-muted">
            <ClaimBadge claim="source_text" form="long" />
            <ClaimBadge claim="measurement" form="long" />
            <ClaimBadge claim="framework" form="long" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {ENTRIES.map((e) => {
          const Icon = e.icon;
          return (
            <Card key={e.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-bg-elevated">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">{e.title}</CardTitle>
                      <p className="mt-0.5 text-xs text-subtle">{e.source}</p>
                    </div>
                  </div>
                  <ClaimBadge claim={e.claim} />
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <p className="text-sm leading-relaxed text-muted">{e.body}</p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="mono rounded-full border border-border px-2 py-0.5 text-[10px] text-subtle"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What to build next (from the seed)</CardTitle>
          <CardDescription>
            Prioritized product path for harmonic-ai-supt + SUPT papers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3 text-sm text-muted leading-relaxed">
            <li>
              <span className="font-medium text-fg">1. This studio (now)</span> —
              instrument that runs the real probe + field console + claim-clean
              atlas. Demo-ready for collaborators and funders.
            </li>
            <li>
              <span className="font-medium text-fg">2. Domain catalogue UI</span> —
              table of pre-run d_ij readings with delta-from-floor and controls.
            </li>
            <li>
              <span className="font-medium text-fg">3. Resonance log + memory</span> —
              Stage 3 of the agent roadmap: store high-DMP / low-DDI prompts as
              seed truths; cluster by score vector.
            </li>
            <li>
              <span className="font-medium text-fg">4. SUPT Agent embodiment</span> —
              wrap an LLM with /reflect pre-pass; modes: Proxy, Demodulator,
              Silent, Reflector.
            </li>
            <li>
              <span className="font-medium text-fg">5. Live Odlyzko import</span> —
              optional large-file path to recompute the anchor from the public
              zeros catalog for full reproducibility demos.
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
