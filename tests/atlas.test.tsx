import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../src/App";
import { MODULES } from "../src/data/modules";
import { PHASES } from "../src/data/phases";
import { countByPhase, filterModules } from "../src/lib/filter";

describe("AI Atlas data integrity", () => {
  it("contains exactly 8 modules across 3 phases with unique IDs", () => {
    expect(MODULES).toHaveLength(8);
    expect(PHASES).toHaveLength(3);
    const ids = new Set(MODULES.map((m) => m.id));
    expect(ids.size).toBe(8);
    const counts = countByPhase(MODULES);
    expect(counts["phase-1"]).toBe(2);
    expect(counts["phase-2"]).toBe(4);
    expect(counts["phase-3"]).toBe(2);
  });

  it("grounds Module 0 with real macOS apps and highlights AGENTS.md & Skill in Module 1", () => {
    const mod0 = MODULES.find((m) => m.id === "day-1-with-ai");
    expect(mod0?.appShowcase?.length).toBeGreaterThanOrEqual(8);
    expect(mod0?.appShowcase?.some((a) => a.name === "Ghostty")).toBe(true);
    expect(mod0?.appShowcase?.some((a) => a.name === "Raycast")).toBe(true);

    const mod1 = MODULES.find((m) => m.id === "ai-concepts");
    expect(mod1?.featuredConcepts?.some((c) => c.name === "AGENTS.md")).toBe(true);
    expect(mod1?.featuredConcepts?.some((c) => c.name.includes("Agent Skill"))).toBe(true);
  });

  it("filters modules by AGENTS.md, Skill, Ghostty, and localhost", () => {
    expect(filterModules(MODULES, { phase: "all", query: "AGENTS.md" }).map((m) => m.id)).toContain(
      "ai-concepts"
    );
    expect(filterModules(MODULES, { phase: "all", query: "Ghostty" }).map((m) => m.id)).toEqual([
      "day-1-with-ai"
    ]);
    expect(filterModules(MODULES, { phase: "all", query: "localhost" }).map((m) => m.id)).toEqual([
      "ip-and-port"
    ]);
  });
});

describe("AI Atlas UI interactions", () => {
  it("opens Module 0 showing real app showcase and Module 1 showing AGENTS.md & Skill", () => {
    render(<App />);
    expect(screen.getAllByText("AGENTS.md").length).toBeGreaterThanOrEqual(2);
    fireEvent.click(screen.getByRole("button", { name: /打开模块 00：如果我第一天使用 AI 我会/ }));
    expect(screen.getAllByText("Ghostty").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Raycast").length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole("button", { name: "下一个模块" }));
    expect(screen.getByText("最容易听懵的核心概念（配真实文件示例）")).toBeInTheDocument();
    expect(screen.getByText("项目说明书 · 必懂")).toBeInTheDocument();
    expect(screen.getByText("可复用 SOP · 必懂")).toBeInTheDocument();
  });
});
