"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, RotateCcw, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DIFFICULTIES, shuffle, type Difficulty } from "@/lib/texts"
import {
  loadProgress,
  saveProgress,
  LEVEL_LABELS,
  type SavedProgress,
} from "@/lib/storage"
import { playErrorSound } from "@/lib/sound"
import { DifficultySelector } from "@/components/difficulty-selector"
import { StatsBar } from "@/components/stats-bar"
import { TypingArea } from "@/components/typing-area"
import { CompletionScreen } from "@/components/completion-screen"

type Screen = "menu" | "playing" | "complete"

export function TypingTrainer() {
  const [screen, setScreen] = useState<Screen>("menu")
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [order, setOrder] = useState<string[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [typed, setTyped] = useState("")
  const [currentErrors, setCurrentErrors] = useState(0)
  const [sessionKeystrokes, setSessionKeystrokes] = useState(0)
  const [sessionErrors, setSessionErrors] = useState(0)
  const [failed, setFailed] = useState(false)
  const [wrongFlash, setWrongFlash] = useState(false)
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [progress, setProgress] = useState<SavedProgress>({
    bestAccuracy: 0,
    totalCompleted: 0,
    highestLevel: null,
  })

  const captureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const config = difficulty ? DIFFICULTIES[difficulty] : null
  const target = order[currentIndex] ?? ""
  const accuracy =
    sessionKeystrokes > 0
      ? Math.max(
          0,
          Math.round(
            ((sessionKeystrokes - sessionErrors) / sessionKeystrokes) * 100,
          ),
        )
      : 100

  const focusCapture = useCallback(() => {
    captureRef.current?.focus()
  }, [])

  useEffect(() => {
    if (screen === "playing") focusCapture()
  }, [screen, currentIndex, focusCapture])

  function startGame(level: Difficulty) {
    const cfg = DIFFICULTIES[level]
    setDifficulty(level)
    setOrder(shuffle(cfg.texts))
    setCurrentIndex(0)
    setTyped("")
    setCurrentErrors(0)
    setSessionKeystrokes(0)
    setSessionErrors(0)
    setFailed(false)
    setScreen("playing")
  }

  function restartCurrentText() {
    setTyped("")
    setCurrentErrors(0)
    setFailed(false)
    focusCapture()
  }

  function finishSession(completedCount: number, finalAccuracy: number) {
    if (difficulty) {
      const updated = saveProgress(progress, {
        accuracy: finalAccuracy,
        completed: completedCount,
        level: difficulty,
      })
      setProgress(updated)
    }
    setScreen("complete")
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (failed || screen !== "playing" || !config) return

    if (e.key === "Backspace") {
      e.preventDefault()
      setTyped((prev) => prev.slice(0, -1))
      return
    }

    // Only handle single printable characters
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return
    e.preventDefault()

    const expected = target[typed.length]
    const isCorrect = e.key === expected

    setSessionKeystrokes((k) => k + 1)

    // Tecla errada: toca o som irritante, conta o erro e NÃO avança.
    // Você só passa para a próxima letra se acertar de verdade.
    if (!isCorrect) {
      playErrorSound()
      setWrongFlash(true)
      if (flashTimer.current) clearTimeout(flashTimer.current)
      flashTimer.current = setTimeout(() => setWrongFlash(false), 250)
      setSessionErrors((s) => s + 1)
      const nextCurrentErrors = currentErrors + 1
      setCurrentErrors(nextCurrentErrors)

      if (nextCurrentErrors >= config.maxErrors) {
        setFailed(true)
      }
      return
    }

    // Tecla correta: avança o cursor.
    const nextTyped = typed + e.key
    setTyped(nextTyped)

    // Texto concluído (só chega aqui acertando todas as letras).
    if (nextTyped.length === target.length) {
      const isLast = currentIndex + 1 >= order.length
      if (isLast) {
        const total = sessionKeystrokes + 1
        const finalAccuracy =
          total > 0
            ? Math.round(((total - sessionErrors) / total) * 100)
            : 100
        finishSession(order.length, finalAccuracy)
      } else {
        setCurrentIndex((i) => i + 1)
        setTyped("")
        setCurrentErrors(0)
      }
    }
  }

  if (screen === "menu") {
    return (
      <DifficultySelector progress={progress} onSelect={startGame} />
    )
  }

  if (screen === "complete" && config) {
    return (
      <CompletionScreen
        accuracy={accuracy}
        totalErrors={sessionErrors}
        totalTexts={order.length}
        levelLabel={LEVEL_LABELS[config.id]}
        onPlayAgain={() => startGame(config.id)}
        onBackToMenu={() => setScreen("menu")}
      />
    )
  }

  if (!config) return null

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setScreen("menu")}
          className="gap-2 text-muted-foreground"
        >
          <ArrowLeft className="size-4" />
          Voltar
        </Button>
        <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium">
          Nível {config.label} · Texto {currentIndex + 1} de {order.length}
        </span>
      </div>

      <div className="mb-6">
        <StatsBar
          currentErrors={currentErrors}
          maxErrors={config.maxErrors}
          accuracy={accuracy}
          completed={currentIndex}
          total={order.length}
        />
      </div>

      <div
        ref={captureRef}
        tabIndex={0}
        role="textbox"
        aria-label="Área de digitação. Comece a digitar o texto exibido."
        onKeyDown={handleKeyDown}
        onBlur={focusCapture}
        className={`rounded-2xl outline-none transition-all ${
          wrongFlash ? "animate-shake ring-2 ring-incorrect" : ""
        }`}
      >
        <TypingArea target={target} typed={typed} />
      </div>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Apenas digite bro 😭
      </p>

      {failed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center">
            <span className="mx-auto mb-5 inline-flex size-16 items-center justify-center rounded-full bg-incorrect/15 text-incorrect">
              <XCircle className="size-9" />
            </span>
            <h2 className="text-balance text-2xl font-bold">
              Você atingiu o limite de erros
            </h2>
            <p className="mt-2 text-muted-foreground">
              Tente novamente. Vamos reiniciar este texto para você praticar com
              calma.
            </p>
            <Button
              size="lg"
              onClick={restartCurrentText}
              className="mt-6 gap-2"
            >
              <RotateCcw className="size-4" />
              Tentar novamente
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
