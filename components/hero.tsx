import Link from "next/link"
import { Target, Timer, TrendingUp } from "lucide-react"

export function Hero() {
  return (
    <section className="px-4 pb-8 pt-16 text-center md:pt-24 md:pb-16">
      <div className="mx-auto max-w-3xl">
        {/* Floating icons */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
            <Target className="h-6 w-6" />
          </div>
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-4xl font-bold text-primary-foreground shadow-lg md:h-24 md:w-24 md:text-5xl">
            R
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
            <Timer className="h-6 w-6" />
          </div>
        </div>

        <h1 className="mb-4 text-balance text-4xl font-extrabold leading-tight text-foreground md:text-6xl md:leading-tight">
          Construye{" "}
          <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
            Consistencia Diaria
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
          La plataforma de rendimiento para estudiantes y profesionales
          ambiciosos.
        </p>

        <Link
          href="#"
          className="mx-auto block max-w-xs rounded-2xl bg-primary px-6 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_14px_0_rgba(34,197,94,0.35)] transition-all hover:shadow-[0_6px_20px_0_rgba(34,197,94,0.45)] active:scale-[0.98]"
        >
          Comenzar Gratis
        </Link>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <TrendingUp className="h-4 w-4" />
          <span>{"\u00DAnete a 2,341 usuarios mejorando cada d\u00EDa"}</span>
        </div>
      </div>
    </section>
  )
}
