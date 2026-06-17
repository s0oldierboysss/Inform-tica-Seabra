import type { Difficulty } from "./texts"

export interface SavedProgress {
  bestAccuracy: number
  totalCompleted: number
  highestLevel: Difficulty | null
}

const STORAGE_KEY = "digitapro-progress"

const LEVEL_RANK: Record<Difficulty, number> = {
  facil: 1,
  medio: 2,
  dificil: 3,
}

export function loadProgress(): SavedProgress {
  if (typeof window === "undefined") {
    return { bestAccuracy: 0, totalCompleted: 0, highestLevel: null }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { bestAccuracy: 0, totalCompleted: 0, highestLevel: null }
    const parsed = JSON.parse(raw) as SavedProgress
    return {
      bestAccuracy: parsed.bestAccuracy ?? 0,
      totalCompleted: parsed.totalCompleted ?? 0,
      highestLevel: parsed.highestLevel ?? null,
    }
  } catch {
    return { bestAccuracy: 0, totalCompleted: 0, highestLevel: null }
  }
}

export function saveProgress(
  current: SavedProgress,
  update: { accuracy: number; completed: number; level: Difficulty },
): SavedProgress {
  const highestLevel =
    !current.highestLevel ||
    LEVEL_RANK[update.level] > LEVEL_RANK[current.highestLevel]
      ? update.level
      : current.highestLevel

  const next: SavedProgress = {
    bestAccuracy: Math.max(current.bestAccuracy, Math.round(update.accuracy)),
    totalCompleted: current.totalCompleted + update.completed,
    highestLevel,
  }

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore write errors
    }
  }
  return next
}

export const LEVEL_LABELS: Record<Difficulty, string> = {
  facil: "Fácil",
  medio: "Médio",
  dificil: "Difícil",
}
