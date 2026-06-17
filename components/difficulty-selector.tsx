import { Keyboard, Trophy, Zap, Flame, Star } from "lucide-react"
import { DIFFICULTIES, type Difficulty } from "@/lib/texts"
import { LEVEL_LABELS, type SavedProgress } from "@/lib/storage"

const ICONS: Record<Difficulty, React.ReactNode> = {
  facil: <Zap className="size-6" />,
  medio: <Flame className="size-6" />,
  dificil: <Star className="size-6" />,
}

interface DifficultySelectorProps {
  progress: SavedProgress
  onSelect: (difficulty: Difficulty) => void
}

export function DifficultySelector({
  progress,
  onSelect,
}: DifficultySelectorProps) {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-10 flex flex-col items-center text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary">
          <Keyboard className="size-4" />
          Mini curso de informática · 8 aulas
        </span>
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
          DIGITAÇÃO
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-lg text-muted-foreground">
          Treine sua digitação no seu próprio ritmo. Escolha um nível e melhore
          sua velocidade e precisão de forma simples e divertida.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {Object.values(DIFFICULTIES).map((cfg) => (
          <button
            key={cfg.id}
            type="button"
            onClick={() => onSelect(cfg.id)}
            className="group flex flex-col items-start rounded-2xl border border-border bg-card p-6 text-left transition-all hover:-translate-y-1 hover:border-primary/60 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              {ICONS[cfg.id]}
            </span>
            <h2 className="text-xl font-semibold">{cfg.label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {cfg.description}
            </p>
            <span className="mt-5 text-sm font-medium text-primary">
              Começar →
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:grid-cols-3">
        <div className="flex items-center gap-3">
          <Trophy className="size-6 text-correct" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Melhor precisão
            </p>
            <p className="text-xl font-semibold tabular-nums">
              {progress.bestAccuracy}%
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Star className="size-6 text-primary" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Textos concluídos
            </p>
            <p className="text-xl font-semibold tabular-nums">
              {progress.totalCompleted}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Flame className="size-6 text-incorrect" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Nível mais alto
            </p>
            <p className="text-xl font-semibold">
              {progress.highestLevel
                ? LEVEL_LABELS[progress.highestLevel]
                : "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
