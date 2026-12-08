import { Clapperboard, Smartphone, Youtube, LayoutTemplate, ArrowRight, MessageCircle } from 'lucide-react'

const whatsapp = (text: string) =>
  `https://wa.me/5511989187304?text=${encodeURIComponent(text)}`

const products = [
  {
    icon: Smartphone,
    name: 'Criativos para Meta Ads',
    tag: 'Produto',
    description:
      'Vídeos e peças pensadas para parar o scroll, explicar a oferta e levar a pessoa para a ação. Formatos para feed, stories e reels.',
    ideal: 'Ideal para e-commerce, infoprodutos e serviços locais.',
    cta: 'Quero criativos para Meta Ads',
    href: whatsapp('Olá! Quero um orçamento de criativos para Meta Ads. Meu nicho é: '),
  },
  {
    icon: Clapperboard,
    name: 'Criativos para TikTok e Reels',
    tag: 'Produto',
    description:
      'Vídeos curtos com gancho forte nos primeiros segundos, legenda dinâmica e edição no ritmo da plataforma.',
    ideal: 'Ideal para marcas que querem atenção e tráfego qualificado.',
    cta: 'Quero criativos para TikTok/Reels',
    href: whatsapp('Olá! Quero um orçamento de criativos para TikTok/Reels. Meu nicho é: '),
  },
  {
    icon: Youtube,
    name: 'Vídeos para YouTube',
    tag: 'Produto',
    description:
      'Roteiro, edição e narrativa para prender o espectador e conduzir para o clique. Formato horizontal e shorts.',
    ideal: 'Ideal para canais, ofertas e campanhas de vídeo.',
    cta: 'Quero vídeos para YouTube',
    href: whatsapp('Olá! Quero um orçamento de vídeos para YouTube. Meu objetivo é: '),
  },
  {
    icon: LayoutTemplate,
    name: 'Landing page de conversão',
    tag: 'Produto',
    description:
      'Página rápida, moderna e focada em uma única ação: levar o visitante a chamar no WhatsApp ou pedir orçamento.',
    ideal: 'Ideal para quem anuncia e precisa de uma página que converte.',
    cta: 'Quero uma landing page',
    href: whatsapp('Olá! Quero um orçamento de landing page. Meu negócio é: '),
  },
]

export default function Services() {
  return (
    <section id="produtos" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Produtos</label>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
              Escolha o formato. <em className="text-muted-foreground not-italic">A gente faz vender.</em>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Produtos digitais criados para performance: cada peça nasce com objetivo, gancho e chamada para ação. A venda é fechada pelo WhatsApp e o orçamento é personalizado.
            </p>
          </div>
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Pedir orçamento
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.name}
              className="liquid-glass group flex flex-col rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/40"
            >
              <div className="flex items-center justify-between">
                <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10">
                  <product.icon size={22} className="text-foreground transition-transform duration-300 group-hover:scale-110" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{product.tag}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-normal text-foreground">
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-foreground/70">
                {product.ideal}
              </p>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-muted-foreground"
              >
                <MessageCircle size={15} />
                {product.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
