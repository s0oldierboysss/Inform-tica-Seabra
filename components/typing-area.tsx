"use client"

interface TypingAreaProps {
  target: string
  typed: string
}

export function TypingArea({ target, typed }: TypingAreaProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
      <p className="select-none font-mono text-2xl leading-relaxed tracking-wide md:text-3xl md:leading-relaxed">
        {target.split("").map((char, i) => {
          let className = "text-pending"
          if (i < typed.length) {
            className =
              typed[i] === char
                ? "text-correct"
                : "text-incorrect underline decoration-2 underline-offset-4"
          } else if (i === typed.length) {
            className =
              "text-foreground bg-primary/30 rounded-sm animate-pulse"
          }
          // Render spaces with a subtle marker when incorrect
          const display =
            char === " " && i < typed.length && typed[i] !== char ? "␣" : char
          return (
            <span key={i} className={className}>
              {display}
            </span>
          )
        })}
      </p>
    </div>
  )
}
