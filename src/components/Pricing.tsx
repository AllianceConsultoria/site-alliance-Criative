import { Check, ArrowRight, Sparkles, Rocket, Crown } from 'lucide-react'

const plans = [
  {
    icon: Sparkles,
    tag: 'START',
    name: 'Presença Express',
    price: 'R$ 1.200',
    period: 'pagamento único',
    description:
      'Para profissionais liberais e serviços locais que precisam de uma presença profissional e conversora rapidamente.',
    features: [
      'Landing page de alta conversão (responsiva)',
      'Copy otimizada para vender',
      'Botão e integração de WhatsApp',
      'SEO básico + publicação',
      'Entrega em até 5 dias úteis',
    ],
    cta: 'Quero a Presença Express',
    url: 'https://wa.me/5511989187304?text=' + encodeURIComponent('Olá! Tenho interesse no pacote START — Presença Express (landing page). Quero começar meu diagnóstico grátis.'),
    featured: false,
  },
  {
    icon: Rocket,
    tag: 'PRO',
    name: 'Presença + Criativos',
    price: 'R$ 2.500',
    period: 'pagamento único',
    description:
      'Para negócios que já vendem, mas querem elevar a conversão e o padrão visual das campanhas.',
    features: [
      'Tudo do pacote START',
      '5 criativos verticais para Meta/TikTok',
      '1 vídeo de apresentação do seu serviço',
      'Kit de imagens promocionais',
      'Apresentação comercial profissional',
    ],
    cta: 'Quero o pacote PRO',
    url: 'https://wa.me/5511989187304?text=' + encodeURIComponent('Olá! Tenho interesse no pacote PRO — Presença + Criativos. Quero receber meu diagnóstico grátis.'),
    featured: true,
  },
  {
    icon: Crown,
    tag: 'PREMIUM',
    name: 'Escopo personalizado',
    price: 'A combinar',
    period: 'sob consulta',
    description:
      'Para quem precisa de uma entrega maior e quer definir o escopo junto, sem depender de verba de mídia.',
    features: [
      'Tudo do pacote PRO',
      'Vídeos e criativos conforme a demanda',
      'Organização da operação e do conteúdo',
      'Automação do atendimento e do acompanhamento',
      'Escopo e prazo definidos junto com você',
    ],
    cta: 'Quero escopo personalizado',
    url: 'https://wa.me/5511989187304?text=' + encodeURIComponent('Olá! Tenho interesse em um escopo personalizado. Quero receber meu diagnóstico grátis.'),
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="planos" className="px-6 py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              Produtos & Pacotes
            </label>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
              Escolha o produto certo <em className="text-muted-foreground not-italic">para vender mais.</em>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Cada pacote entrega sua presença digital, seus vídeos e seus criativos organizados de
              uma vez. Você aprova antes de publicar. Sem letras miúdas.
            </p>
          </div>
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Não sabe qual escolher? Diagnóstico grátis
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.tag}
              className={`liquid-glass group relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:shadow-2xl ${
                plan.featured
                  ? 'border-white/25 bg-white/10 hover:border-white/40 hover:shadow-black/50 lg:-translate-y-3'
                  : 'border-white/10 hover:border-white/25 hover:bg-white/5 hover:shadow-black/40'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-4 py-1 text-xs font-medium uppercase tracking-widest text-background">
                  Mais escolhido
                </span>
              )}

              <div className="flex items-center justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                    plan.featured ? 'border-white/40 bg-white/10' : 'border-white/10 bg-white/5'
                  }`}
                >
                  <plan.icon size={22} className="text-foreground" />
                </div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {plan.tag}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-normal text-foreground">
                {plan.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>

              <div className="mt-6">
                <span className="font-display text-5xl font-normal text-foreground">
                  {plan.price}
                </span>
                <span className="ml-2 text-xs uppercase tracking-widest text-muted-foreground">
                  {plan.period}
                </span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.featured ? 'bg-white/15 text-foreground' : 'bg-white/5 text-foreground'
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 ${
                  plan.featured
                    ? 'bg-foreground text-background hover:scale-[1.02]'
                    : 'liquid-glass border border-white/15 text-foreground hover:border-white/30 hover:bg-white/10'
                }`}
              >
                {plan.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-center">
          <p className="text-xs leading-relaxed text-muted-foreground/90">
            <span className="text-foreground/90">Sem risco no começo:</span> diagnóstico gratuito de 15 min, proposta clara e ajustes até você aprovar antes da publicação. Valores podem variar conforme a complexidade; o escopo personalizado é definido depois do diagnóstico.
          </p>
        </div>
      </div>
    </section>
  )
}
