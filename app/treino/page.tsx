import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { TypingTrainer } from "@/components/typing-trainer"

export const metadata = {
  title: "Treino de Digitação — Informática & Office",
  description:
    "Treine sua digitação com textos de diferentes níveis. Você só avança acertando as letras.",
}

export default function TreinoPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center px-4 py-8 md:py-12">
      <div className="w-full max-w-3xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </Link>
      </div>
      <TypingTrainer />
    </main>
  )
}
