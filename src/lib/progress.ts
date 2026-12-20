const STORAGE_KEY = "aiatlas:completed-modules:v1";

export function loadCompletedModules(validIds: Set<string>): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string => typeof id === "string" && validIds.has(id)
    );
  } catch {
    return [];
  }
}

export function saveCompletedModules(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private browsing restrictions
  }
}
