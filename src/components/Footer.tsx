export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl text-foreground">
            Alliance<sup className="text-xs">®</sup>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Sites, vídeos e criativos que trazem cliente pro WhatsApp.
          </p>
        </div>

        <a
          href="mailto:allianceconsultoriaal@gmail.com"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          allianceconsultoriaal@gmail.com
        </a>

        <p className="text-xs text-muted-foreground">
          © 2026 Alliance Estúdio Criativo — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
