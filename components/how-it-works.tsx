import { Crosshair, Timer, Rocket } from "lucide-react"

const steps = [
  {
    icon: Crosshair,
    title: "1. Define tu Meta",
    description:
      "Elige la duraci\u00F3n de tus sesiones de enfoque y objetivo semanal.",
  },
  {
    icon: Timer,
    title: "2. Completa Sesiones",
    description:
      "Inicia tu temporizador. Trabaja profundamente. Registra tu progreso.",
  },
  {
    icon: Rocket,
    title: "3. Gana Recompensas",
    description:
      "Gana XP, mant\u00E9n rachas, y desbloquea premios reales.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-muted px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-2xl font-bold text-foreground md:mb-14 md:text-3xl">
          {"C\u00F3mo Funciona"}
        </h2>

        <div className="mx-auto grid max-w-md gap-4 md:max-w-none md:grid-cols-3 md:gap-6">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md md:p-8"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary">
                <step.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-card-foreground">
                {step.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
