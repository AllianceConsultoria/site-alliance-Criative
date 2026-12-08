import { ArrowUpRight } from 'lucide-react'

interface Project {
  title: string
  category: string
  description: string
  media: React.ReactNode
  href?: string
  external?: boolean
}

const projects: Project[] = [
  {
    title: 'Indústria CNC',
    category: 'Site Institucional',
    description: 'Site institucional para indústria de usinagem — máquinas, capacidade produtiva e contato direto.',
    media: <video className="h-full w-full object-cover" autoPlay loop muted playsInline src="/videos/torno.mp4" />,
  },
  {
    title: 'ANARQ Arquitetura',
    category: 'Site Cinematográfico',
    description: 'Site cinematográfico para estúdio de arquitetura — vídeo em tela cheia e identidade visual forte.',
    media: <video className="h-full w-full object-cover" autoPlay loop muted playsInline src="/videos/anarq.mp4" />,
  },
  {
    title: 'Gian Casas Imobiliária',
    category: 'Portal Imobiliário',
    description: 'Portal completo: vitrine de imóveis, blog com SEO, login e painel de gestão.',
    media: <img src="/images/shot-gian.jpg" alt="Gian Casas Imobiliária" className="h-full w-full object-cover" />,
    href: 'https://gian-casas-web.vercel.app',
    external: true,
  },
  {
    title: 'Alliance Licitações',
    category: 'Site Institucional',
    description: 'Site institucional para prospecção de licitações públicas com captura de leads.',
    media: <img src="/images/shot-licitacao.jpg" alt="Alliance Licitações" className="h-full w-full object-cover" />,
    href: 'https://allianceconsultoria.netlify.app',
    external: true,
  },
  {
    title: 'Alliance Estúdio',
    category: 'Landing Page',
    description: 'Landing page do estúdio — a base desta nova versão cinematográfica.',
    media: <img src="/images/shot-alliance.jpg" alt="Alliance Estúdio" className="h-full w-full object-cover" />,
    href: 'https://alliance-criativos.vercel.app',
    external: true,
  },
  {
    title: 'Landing de Conversão',
    category: 'Landing Page',
    description: 'Landing page focada em conversão — mensagem direta, oferta clara e CTA forte.',
    media: <img src="/images/landing.jpg" alt="Landing de conversão" className="h-full w-full object-cover" />,
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Portfólio</label>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
              Projetos reais. <em className="text-muted-foreground not-italic">Feitos para vender.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
            Sites e páginas entregues para segmentos diferentes. Veja o padrão visual e imagine o seu negócio no próximo card.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const content = (
              <>
                <div className="relative aspect-video w-full overflow-hidden">
                  {project.media}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80" />
                  <span className="liquid-glass absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] uppercase tracking-widest text-foreground">
                    {project.category}
                  </span>
                  {project.external && (
                    <span className="liquid-glass absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full">
                      <ArrowUpRight size={14} />
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-normal text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-foreground/80 transition-colors group-hover:text-foreground">
                    {project.external ? 'Ver site' : 'Quero um site assim'}
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </>
            )

            const className =
              'liquid-glass group block overflow-hidden rounded-3xl border border-white/10 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/40'

            return project.external ? (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            ) : (
              <a key={project.title} href="#contato" className={className}>
                {content}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
