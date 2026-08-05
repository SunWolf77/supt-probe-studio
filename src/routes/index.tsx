import { createFileRoute } from "@tanstack/react-router";
import {
  Atom,
  BookMarked,
  Landmark,
  Layers,
  Library,
  Microscope,
  RadioTower,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProbeLab } from "@/components/probe/probe-lab";
import { ZetaAnchorPanel } from "@/components/probe/zeta-anchor-panel";
import { FieldConsole } from "@/components/field/field-console";
import { LiteratureAtlas } from "@/components/atlas/literature-atlas";
import { DomainCatalogue } from "@/components/catalogue/domain-catalogue";
import { ClaimLayers } from "@/components/claims/claim-layers";
import { ScienceLog } from "@/components/science/science-log";
import { Z0_OHMS, ZETA_VACUUM_FLOOR } from "@/lib/supt/constants";
import { RECOMPUTED_ANCHOR } from "@/lib/supt/zeta-anchor";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-border bg-bg-elevated/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface">
              <Atom className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium tracking-tight text-fg">
                SUPT Probe Studio
              </p>
              <p className="text-[11px] text-subtle">
                Sheppard’s Universal Proxy Theory · α = 0.01
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 mono text-[11px] text-subtle">
            <span>
              floor <span className="text-warn">{ZETA_VACUUM_FLOOR}</span>
            </span>
            <span className="text-border-strong">|</span>
            <span>
              recompute{" "}
              <span className="text-primary">
                {RECOMPUTED_ANCHOR.dij.toFixed(4)}
              </span>
            </span>
            <span className="text-border-strong">|</span>
            <span>
              Z₀ <span className="text-primary">{Z0_OHMS} Ω</span>
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <section className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.16em] text-subtle">
            Instrument layer for harmonic-ai-supt
          </p>
          <h1 className="mt-2 text-balance text-3xl font-medium tracking-tight text-fg sm:text-4xl">
            Read the scalar address of any ordered sequence.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Frozen geometric probe, independent recomputes on public data,
            domain catalogue with claim hygiene, and dual Odlyzko floors —
            paper numbers never silently overwritten.
          </p>
        </section>

        <Tabs defaultValue="science" className="w-full">
          <TabsList className="w-full sm:w-auto flex-wrap h-auto">
            <TabsTrigger value="science" className="gap-1.5">
              <Microscope className="h-3.5 w-3.5" />
              Science
            </TabsTrigger>
            <TabsTrigger value="claims" className="gap-1.5">
              <Layers className="h-3.5 w-3.5" />
              Claims
            </TabsTrigger>
            <TabsTrigger value="catalogue" className="gap-1.5">
              <Library className="h-3.5 w-3.5" />
              Catalogue
            </TabsTrigger>
            <TabsTrigger value="anchor" className="gap-1.5">
              <Landmark className="h-3.5 w-3.5" />
              Anchor
            </TabsTrigger>
            <TabsTrigger value="probe" className="gap-1.5">
              <Atom className="h-3.5 w-3.5" />
              Probe Lab
            </TabsTrigger>
            <TabsTrigger value="field" className="gap-1.5">
              <RadioTower className="h-3.5 w-3.5" />
              Field Console
            </TabsTrigger>
            <TabsTrigger value="atlas" className="gap-1.5">
              <BookMarked className="h-3.5 w-3.5" />
              Atlas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="science">
            <ScienceLog />
          </TabsContent>
          <TabsContent value="claims">
            <ClaimLayers />
          </TabsContent>
          <TabsContent value="catalogue">
            <DomainCatalogue />
          </TabsContent>
          <TabsContent value="anchor">
            <ZetaAnchorPanel />
          </TabsContent>
          <TabsContent value="probe">
            <ProbeLab />
          </TabsContent>
          <TabsContent value="field">
            <FieldConsole />
          </TabsContent>
          <TabsContent value="atlas">
            <LiteratureAtlas />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-border mt-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            SUPT Program · Sheppard’s Universal Proxy Theory · Paul T. Sheppard
            · TXu 2-468-771
          </p>
          <p>
            Zeros: Odlyzko zeros6 · PDB 2HHB · Harmonic AI · SunWolf77
          </p>
        </div>
      </footer>
    </div>
  );
}
