import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Início', href: '#inicio', active: true },
  { label: 'Serviços', href: '#servicos', active: false },
  { label: 'Portfólio', href: '#portfolio', active: false },
  { label: 'Planos', href: '#planos', active: false },
  { label: 'Contato', href: '#contato', active: false },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/40 backdrop-blur-md">
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
        {/* Logo */}
        <a href="#inicio" className="font-display text-3xl tracking-tight text-foreground">
          Alliance<sup className="text-xs">®</sup>
        </a>

        {/* Links desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                link.active
                  ? 'text-sm text-foreground transition-colors'
                  : 'text-sm text-muted-foreground transition-colors hover:text-foreground'
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA desktop */}
        <a
          href="#contato"
          className="liquid-glass hidden rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] md:block"
        >
          Iniciar Projeto
        </a>

        {/* Botão mobile */}
        <button
          className="text-muted-foreground hover:text-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div className="border-t border-white/5 bg-background/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="liquid-glass mt-2 rounded-full px-6 py-3 text-center text-sm text-foreground"
            >
              Iniciar Projeto
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
