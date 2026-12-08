import { Youtube, Mail } from 'lucide-react'

const socials = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@AllianceEstudio',
    icon: Youtube,
  },
]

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
          <div className="mt-4 flex items-center justify-center gap-3 md:justify-start">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Alliance Estúdio Criativo no ${s.label}`}
                className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:scale-105 hover:text-foreground"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <a
          href="mailto:allianceconsultoriaal@gmail.com"
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Mail size={16} />
          allianceconsultoriaal@gmail.com
        </a>

        <p className="text-xs text-muted-foreground">
          © 2026 Alliance Estúdio Criativo — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
