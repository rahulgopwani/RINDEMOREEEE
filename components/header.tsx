import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-sans text-lg font-bold text-primary-foreground">
            R
          </div>
          <span className="text-xl font-bold text-foreground">Rindemore</span>
        </Link>
        <Link
          href="#"
          className="rounded-lg px-4 py-2 font-semibold text-primary transition-colors hover:bg-accent"
        >
          Entrar
        </Link>
      </div>
    </header>
  )
}
