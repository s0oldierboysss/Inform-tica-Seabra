import { AlertTriangle, CheckCircle2, Target, ListChecks } from "lucide-react"

interface StatItemProps {
  icon: React.ReactNode
  label: string
  value: string
  tone?: "default" | "danger" | "success"
}

function StatItem({ icon, label, value, tone = "default" }: StatItemProps) {
  const toneClass =
    tone === "danger"
      ? "text-incorrect"
      : tone === "success"
        ? "text-correct"
        : "text-primary"
  return (
    <div className="flex items-center gap-3 rounded-lg bg-secondary/60 px-4 py-3">
      <span className={toneClass} aria-hidden="true">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span className={`text-lg font-semibold tabular-nums ${toneClass}`}>
          {value}
        </span>
      </div>
    </div>
  )
}

interface StatsBarProps {
  currentErrors: number
  maxErrors: number
  accuracy: number
  completed: number
  total: number
}

export function StatsBar({
  currentErrors,
  maxErrors,
  accuracy,
  completed,
  total,
}: StatsBarProps) {
  const nearLimit = currentErrors >= maxErrors - Math.ceil(maxErrors * 0.2)
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatItem
        icon={<AlertTriangle className="size-5" />}
        label="Erros atuais"
        value={`${currentErrors} / ${maxErrors}`}
        tone={nearLimit ? "danger" : "default"}
      />
      <StatItem
        icon={<Target className="size-5" />}
        label="Precisão"
        value={`${accuracy}%`}
        tone="success"
      />
      <StatItem
        icon={<ListChecks className="size-5" />}
        label="Textos concluídos"
        value={`${completed} / ${total}`}
      />
      <StatItem
        icon={<CheckCircle2 className="size-5" />}
        label="Limite de erros"
        value={`${maxErrors}`}
      />
    </div>
  )
}
