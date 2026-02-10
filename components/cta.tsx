import Link from "next/link"

export function CTA() {
  return (
    <section className="bg-accent px-4 py-16 text-center md:py-24">
      <div className="mx-auto max-w-xl">
        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
          {"\u00BFListo para Comenzar?"}
        </h2>
        <p className="mx-auto mb-10 max-w-md text-lg leading-relaxed text-muted-foreground">
          {"\u00DAnete a miles mejorando cada d\u00EDa."}
        </p>
        <Link
          href="#"
          className="inline-block rounded-2xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_14px_0_rgba(34,197,94,0.35)] transition-all hover:shadow-[0_6px_20px_0_rgba(34,197,94,0.45)] active:scale-[0.98]"
        >
          Empezar Ahora
        </Link>
      </div>
    </section>
  )
}
