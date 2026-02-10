import { CheckCircle2, BarChart3, Trophy } from "lucide-react"

const benefits = [
  {
    icon: CheckCircle2,
    title: "Mant\u00E9n Consistencia",
    description:
      "Las rachas diarias te mantienen regresando, incluso cuando la motivaci\u00F3n se desvanece.",
  },
  {
    icon: BarChart3,
    title: "Progreso Visible",
    description:
      "Observa crecer tus estad\u00EDsticas con an\u00E1lisis detallados.",
  },
  {
    icon: Trophy,
    title: "Recompensas Reales",
    description:
      "Canjea tu XP por premios reales: Spotify, Amazon, caf\u00E9 y m\u00E1s.",
  },
]

export function Benefits() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-2xl font-bold text-foreground md:mb-14 md:text-3xl">
          {"Por Qu\u00E9 Rindemore"}
        </h2>

        <div className="mx-auto grid max-w-lg gap-8 md:max-w-none md:grid-cols-3 md:gap-10">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <benefit.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
