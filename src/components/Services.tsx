import { LayoutTemplate, Video, Play, Film, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: LayoutTemplate,
    title: 'Site e landing page que vendem',
    description:
      'Página rápida, pensada pro celular, com WhatsApp a um toque e otimizada pro Google.',
  },
  {
    icon: Video,
    title: 'Edição de vídeos profissionais',
    description:
      'Reels e vídeos de serviço com gancho nos primeiros segundos, legendas e ritmo que prendem o scroll.',
  },
  {
    icon: Play,
    title: 'Criativos para anúncios',
    description:
      'Peças verticais pra Meta, TikTok e YouTube prontas pra testar, com roteiro e tese definidos.',
  },
  {
    icon: Film,
    title: 'Produção audiovisual sob demanda',
    description:
      'Captação e edição quando o negócio precisa de material novo, sem contratar equipe própria.',
  },
]

export default function Services() {
  return (
    <section id="servicos" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Tudo o que faz cliente chegar <em className="text-muted-foreground not-italic">até você.</em>
          </h2>
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Pedir orçamento
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="liquid-glass group rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/40"
            >
              <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10">
                <service.icon size={22} className="text-foreground transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-normal text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
