import { PartyPopper, RotateCcw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CompletionScreenProps {
  accuracy: number
  totalErrors: number
  totalTexts: number
  levelLabel: string
  onPlayAgain: () => void
  onBackToMenu: () => void
}

export function CompletionScreen({
  accuracy,
  totalErrors,
  totalTexts,
  levelLabel,
  onPlayAgain,
  onBackToMenu,
}: CompletionScreenProps) {
  return (
    <div className="mx-auto w-full max-w-2xl text-center">
      <div className="rounded-3xl border border-border bg-card p-8 md:p-12">
        <span className="mx-auto mb-6 inline-flex size-20 items-center justify-center rounded-full bg-correct/15 text-correct">
          <PartyPopper className="size-10" />
        </span>
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
          Parabéns! 🎉
        </h1>
        <p className="mt-3 text-pretty text-lg text-muted-foreground">
          Você concluiu todos os {totalTexts} textos do nível{" "}
          <span className="font-semibold text-foreground">{levelLabel}</span>.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-secondary/60 p-6">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">
              Precisão final
            </p>
            <p className="mt-1 text-4xl font-bold tabular-nums text-correct">
              {accuracy}%
            </p>
          </div>
          <div className="rounded-2xl bg-secondary/60 p-6">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">
              Total de erros
            </p>
            <p className="mt-1 text-4xl font-bold tabular-nums text-incorrect">
              {totalErrors}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={onPlayAgain} className="gap-2">
            <RotateCcw className="size-4" />
            Jogar novamente
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={onBackToMenu}
            className="gap-2"
          >
            <Home className="size-4" />
            Escolher nível
          </Button>
        </div>
      </div>
    </div>
  )
}
