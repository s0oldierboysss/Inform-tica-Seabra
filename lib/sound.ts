// Som de erro propositalmente irritante, inspirado no "Asterisco" padrão do Windows.
// Usa a Web Audio API para sintetizar um bipe duplo agudo, sem precisar de arquivos.

let audioCtx: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!Ctor) return null
    audioCtx = new Ctor()
  }
  return audioCtx
}

function beep(ctx: AudioContext, freq: number, start: number, duration: number) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  // Onda quadrada deixa o som mais estridente e incômodo.
  osc.type = "square"
  osc.frequency.setValueAtTime(freq, start)

  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.28, start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration)
}

export function playErrorSound() {
  const ctx = getContext()
  if (!ctx) return
  // Alguns navegadores suspendem o contexto até a primeira interação.
  if (ctx.state === "suspended") {
    void ctx.resume()
  }

  const now = ctx.currentTime
  // Dois tons agudos em sequência rápida, lembrando o alerta do sistema.
  beep(ctx, 988, now, 0.12) // Si5
  beep(ctx, 740, now + 0.13, 0.16) // Fá#5
}
