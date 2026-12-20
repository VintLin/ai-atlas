import type { AtlasModule, PhaseId } from "../types/atlas";

export interface FilterCriteria {
  phase: PhaseId | "all";
  query: string;
}

export function filterModules(
  modules: AtlasModule[],
  { phase, query }: FilterCriteria
): AtlasModule[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return modules.filter((mod) => {
    if (phase !== "all" && mod.phaseId !== phase) {
      return false;
    }
    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      mod.index,
      mod.id,
      mod.title,
      mod.englishTitle,
      mod.tagline,
      mod.labTitle,
      mod.analogy.headline,
      mod.analogy.detail,
      ...mod.keywords,
      ...(mod.appShowcase ?? []).flatMap((a) => [a.name, a.category, a.oneLiner, a.whyUse]),
      ...(mod.featuredConcepts ?? []).flatMap((c) => [
        c.name,
        c.badge,
        c.plainMeaning,
        c.whenToUse
      ]),
      ...(mod.comparisonTable ? [mod.comparisonTable.title, ...mod.comparisonTable.rows.flat()] : []),
      ...mod.conceptTiers.flatMap((tier) => [
        tier.title,
        ...tier.items.flatMap((i) => [i.term, i.summary])
      ]),
      ...mod.pitfalls.flatMap((p) => [p.dimension, p.pitfall, p.solution])
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export function countByPhase(modules: AtlasModule[]): Record<PhaseId, number> {
  const counts: Record<PhaseId, number> = {
    "phase-1": 0,
    "phase-2": 0,
    "phase-3": 0
  };
  for (const mod of modules) {
    counts[mod.phaseId] += 1;
  }
  return counts;
}

export function getAdjacentModuleId(
  pool: AtlasModule[],
  currentId: string | null,
  direction: -1 | 1
): string | null {
  if (!currentId || pool.length === 0) return null;
  const idx = pool.findIndex((item) => item.id === currentId);
  if (idx < 0) return null;
  const nextIdx = (idx + direction + pool.length) % pool.length;
  return pool[nextIdx]?.id ?? null;
}

export function parseInitialUrlState(
  validPhases: Set<string>,
  validModuleIds: Set<string>
): {
  phase: PhaseId | "all";
  query: string;
  selectedId: string | null;
} {
  if (typeof window === "undefined") {
    return { phase: "all", query: "", selectedId: null };
  }
  const url = new URL(window.location.href);
  const rawPhase = url.searchParams.get("phase") ?? "all";
  const phase = validPhases.has(rawPhase) ? (rawPhase as PhaseId) : "all";
  const query = url.searchParams.get("q") ?? "";
  const hashId = window.location.hash.replace(/^#/, "").trim();
  const selectedId = hashId && validModuleIds.has(hashId) ? hashId : null;
  return { phase, query, selectedId };
}
