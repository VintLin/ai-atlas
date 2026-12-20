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

  it("ensures every module has analogy, concept tiers, pitfalls, and prompts", () => {
    for (const mod of MODULES) {
      expect(mod.analogy.headline.length).toBeGreaterThan(0);
      expect(mod.conceptTiers.length).toBeGreaterThanOrEqual(3);
      expect(mod.pitfalls.length).toBeGreaterThanOrEqual(3);
      expect(mod.prompts.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("filters modules by phase and multi-term search query", () => {
    const localHits = filterModules(MODULES, { phase: "all", query: "localhost" });
    expect(localHits.map((m) => m.id)).toEqual(["ip-and-port"]);

    const phase3Hits = filterModules(MODULES, { phase: "phase-3", query: "" });
    expect(phase3Hits).toHaveLength(2);
  });
});

describe("AI Atlas UI interactions", () => {
  it("renders all 8 modules and opens modal with interactive lab", () => {
    render(<App />);
    expect(screen.getByText("AI 通识图谱")).toBeInTheDocument();
    expect(screen.getByText("如果我第一天使用 AI 我会")).toBeInTheDocument();
    expect(screen.getByText("执行 & 审核 Subagent")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /打开模块 03：IP 与端口/ }));
    expect(screen.getByText(/15 秒交互微实验：快递路由与敲门模拟器/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /发 localhost 给朋友/ }));
    expect(screen.getByText(/敲错楼栋！/)).toBeInTheDocument();
  });
});
