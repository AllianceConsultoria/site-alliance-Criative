import { type ReactNode } from 'react'
import {
  ArrowRight, Play, Video, LayoutTemplate,
  Compass, FileText, Film, Award, TrendingUp, Eye, Zap,
  MessageCircle, Shield, BarChart3, Check, X, ChevronDown,
  Search, Layers, Image as ImageIcon, Youtube, Mail, Repeat,
} from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const WHATSAPP_NUMBER = '5511989187304'
const WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Alliance Estúdio Criativo e quero o diagnóstico grátis do meu criativo.'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
const YOUTUBE_URL = 'https://www.youtube.com/@AllianceEstudio'
const EMAIL = 'allianceconsultoriaal@gmail.com'

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/* ─── Scroll Reveal ─── */
function Reveal({ children, className = '', type = 'up', stagger = 0 }: {
  children: ReactNode; className?: string; type?: 'up' | 'left' | 'right' | 'scale'; stagger?: number
}) {
  const { ref, isVisible } = useInView(0.1)
  const cls = type === 'up' ? ['scroll-hidden', 'scroll-visible']
    : type === 'left' ? ['scroll-hidden-left', 'scroll-visible-left']
    : type === 'right' ? ['scroll-hidden-right', 'scroll-visible-right']
    : ['scroll-hidden-scale', 'scroll-visible-scale']
  return (
    <div ref={ref} className={`${isVisible ? cls[1] : cls[0]} ${className}`} style={{ transitionDelay: `${stagger}s` }}>
      {children}
    </div>
  )
}

/* ─── Vídeo de fundo fixo (toda a página) ─── */
function VideoBackground() {
  return (
    <div className="video-bg pointer-events-none" aria-hidden="true">
      <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-fallback.jpg" src="/videos/hero.mp4" tabIndex={-1} />
      {/* Grade de dados perspectiva */}
      <div className="absolute inset-0 grid-floor opacity-40" />
      {/* Partículas */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="dot-particle"
          style={{
            left: `${8 + i * 8}%`,
            top: `${10 + (i % 5) * 18}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${4 + (i % 3) * 1.5}s`,
          }}
        />
      ))}
      {/* Linhas de dados verticais */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="data-column"
          style={{
            left: `${12 + i * 16}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${5 + i}s`,
          }}
        />
      ))}
      {/* Glows ambientais */}
      <div className="absolute left-[10%] top-[20%] h-[400px] w-[400px] rounded-full bg-blue-500/[0.03] blur-[120px] animate-ambient" />
      <div className="absolute bottom-[10%] right-[10%] h-[350px] w-[350px] rounded-full bg-purple-500/[0.03] blur-[120px] animate-ambient" style={{ animationDelay: '4s' }} />
    </div>
  )
}

/* ─── Header ─── */
function Header() {
  const links = [
    { href: '#demonstracao', label: 'Demonstração' },
    { href: '#o-que-voce-recebe', label: 'O que você recebe' },
    { href: '#processo', label: 'Processo' },
    { href: '#faq', label: 'FAQ' },
  ]
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#002942]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#inicio" aria-label="Alliance Estúdio Criativo — voltar ao início" className="min-w-0 shrink-0">
          <span className="block font-display text-[1.4rem] leading-none text-foreground">
            Alliance<sup className="text-[0.55rem] align-super">®</sup>
          </span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Estúdio Criativo
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir diagnóstico grátis pelo WhatsApp"
          className="liquid-glass inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-white/30 hover:scale-[1.03] sm:px-6 sm:py-3 sm:text-base"
        >
          Diagnóstico grátis <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pb-32 pt-36 text-center sm:px-6 sm:pb-24">
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <span className="animate-fade-up liquid-glass mb-8 inline-block rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/85">
          Criativos para Meta Ads • TikTok • YouTube
        </span>
        <h1 id="titulo-hero" className="animate-fade-up-1 font-display text-[2.65rem] font-normal leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Seu anúncio não precisa de mais verba. <em className="text-muted-foreground">Precisa de um criativo que pare o dedo.</em>
        </h1>
        <p className="animate-fade-up-2 mx-auto mt-7 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-xl">
          Produzimos vídeos de alta conversão com gancho nos primeiros 3 segundos, roteiro que vende e leitura de ROAS, CPA e CTR para você saber o que testar depois — sem achismo.
        </p>
        <div className="animate-fade-up-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero meu diagnóstico grátis pelo WhatsApp"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-2xl shadow-[#25D366]/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-[#25D366]/40 sm:w-auto sm:px-10 sm:py-5 sm:text-lg"
          >
            <MessageCircle size={22} aria-hidden="true" /> Quero meu diagnóstico grátis
          </a>
          <a
            href="#demonstracao"
            aria-label="Ver a demonstração do trabalho"
            className="liquid-glass flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-foreground transition-all duration-300 hover:border-white/30 hover:scale-[1.03] sm:w-auto sm:px-10 sm:py-5"
          >
            <Play size={19} aria-hidden="true" /> Ver a demonstração do trabalho
          </a>
        </div>
        <p className="animate-fade-up-4 mt-7 text-sm text-muted-foreground">
          Para gestores de tráfego, diretores de marketing e donos de e-commerce.
        </p>
      </div>
    </section>
  )
}

/* ─── Dor ─── */
function Pain() {
  const pains = [
    { icon: Eye, title: 'Ninguém para nos primeiros segundos', desc: 'O criativo entra no feed, passa batido e a verba vai embora sem atenção.' },
    { icon: TrendingUp, title: 'Clica, mas não compra', desc: 'O clique até vem, mas a página não sustenta a promessa. O problema não é só o público.' },
    { icon: Zap, title: 'Você testa no escuro', desc: 'Sem leitura de ROAS, CPA e CTR, cada novo teste vira palpite — e a escala trava.' },
  ]
  return (
    <section className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-dor">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">O problema</p>
        <h2 id="titulo-dor" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          A campanha está certa. <em className="text-muted-foreground">O criativo é que está segurando a escala.</em>
        </h2>
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {pains.map((item, i) => (
          <Reveal key={item.title} stagger={i * 0.12} className="h-full">
            <div className="liquid-glass h-full rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:border-red-400/25 hover:bg-white/[0.06]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <item.icon size={20} className="text-red-300/80" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mx-auto mt-12 max-w-3xl text-center">
        <p className="font-display text-2xl text-foreground sm:text-3xl">É exatamente isso que a Alliance resolve.</p>
        <p className="mt-3 text-sm text-muted-foreground">
          <a href="#demonstracao" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
            Veja abaixo o formato de criativo e de leitura que você recebe
          </a>
        </p>
      </Reveal>
    </section>
  )
}

/* ─── Demonstração ─── */
type DemoCase = {
  platform: string
  objective: string
  hook: string
  visual: 'video' | 'vertical' | 'youtube'
  metrics: { roas: string; cpa: string; ctr: string }
  reading: string
  nextTest: string
}

const demoCases: DemoCase[] = [
  {
    platform: 'Meta Ads',
    objective: 'Parar o scroll e levar o clique certo para a página ou o WhatsApp.',
    hook: '“Seu CPA sobe toda vez que você troca só o público?”',
    visual: 'video',
    metrics: { roas: '3,2', cpa: 'R$ 48', ctr: '2,8%' },
    reading: 'Neste exemplo, o CTR mostra se o gancho gerou atenção. CPA e ROAS dizem se essa atenção virou ação.',
    nextTest: 'Manter a mesma prova e trocar apenas o gancho dos primeiros 3 segundos.',
  },
  {
    platform: 'TikTok',
    objective: 'Entrar no feed com abertura rápida e transformar atenção em clique.',
    hook: '“Pare de mostrar o produto. Mostre primeiro o problema.”',
    visual: 'vertical',
    metrics: { roas: '2,7', cpa: 'R$ 39', ctr: '3,4%' },
    reading: 'Neste exemplo, um CTR mais alto indica que a abertura segurou o dedo. CPA e ROAS confirmam se vale escalar.',
    nextTest: 'Variar a prova no meio do vídeo mantendo o gancho que funcionou.',
  },
  {
    platform: 'YouTube',
    objective: 'Criar consideração com explicação curta, prova e chamada clara.',
    hook: '“Antes de aumentar a verba, olhe para o primeiro frame.”',
    visual: 'youtube',
    metrics: { roas: '4,1', cpa: 'R$ 62', ctr: '1,9%' },
    reading: 'Neste exemplo, o CTR tende a ser menor em formatos mais longos. A decisão vem do conjunto: ROAS, CPA e clique.',
    nextTest: 'Antecipar a prova e testar uma abertura mais curta.',
  },
]

function DemoVisual({ type }: { type: DemoCase['visual'] }) {
  if (type === 'video') {
    return (
      <div className="relative mt-6 h-52 overflow-hidden rounded-2xl border border-white/10 bg-[#002942]">
        <video
          className="h-full w-full object-cover"
          autoPlay loop muted playsInline preload="metadata"
          poster="/images/hero-fallback.jpg" src="/videos/hero.mp4"
          aria-label="Prévia em vídeo do formato de criativo de demonstração para Meta Ads"
          tabIndex={-1}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#002942]/90 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-[#002942]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          Prévia do criativo
        </span>
      </div>
    )
  }

  if (type === 'vertical') {
    return (
      <div className="relative mt-6 h-52 overflow-hidden rounded-2xl border border-white/10 bg-[#002942]" aria-hidden="true">
        <img src="/images/bg-pattern.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002942] via-[#002942]/35 to-transparent" />
        <div className="absolute left-1/2 top-1/2 flex h-36 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[1.25rem] border border-white/25 bg-[#002942]/85 px-2 text-center backdrop-blur-sm">
          <Play size={22} className="text-white" />
          <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Formato vertical</span>
          <span className="mt-1 font-display text-xl text-white">9:16</span>
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-[#002942]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          Abertura 0–3s
        </span>
      </div>
    )
  }

  return (
    <div className="relative mt-6 h-52 overflow-hidden rounded-2xl border border-white/10 bg-[#002942]" aria-hidden="true">
      <img src="/images/bg-pattern.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#002942] via-[#002942]/35 to-transparent" />
      <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#002942]/85 backdrop-blur-sm">
        <Play size={26} className="ml-1 text-white" />
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-[#002942]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
        Capa + criativo
      </span>
    </div>
  )
}

function Demonstration() {
  const scriptSteps = ['Gancho', 'Dor', 'Prova', 'Oferta', 'CTA']
  return (
    <section id="demonstracao" className="section-darker px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-demonstracao">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Portfólio de demonstração</p>
          <h2 id="titulo-demonstracao" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Veja exatamente o que você recebe
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Portfólio de demonstração: veja o formato do criativo e do relatório que você recebe. As métricas são ilustrativas, para você entender como lemos ROAS, CPA e CTR e decidimos o próximo teste.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {demoCases.map((item, i) => (
            <Reveal key={item.platform} stagger={i * 0.12} className="h-full">
              <article className="liquid-glass flex h-full flex-col rounded-3xl border border-white/10 p-5 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.05] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-purple-300/35 bg-purple-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-purple-100">
                    Demonstração
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{item.platform}</span>
                </div>

                <DemoVisual type={item.visual} />

                <h3 className="mt-6 font-display text-3xl text-foreground">{item.platform}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.objective}</p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Gancho — primeiros 3 segundos</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">{item.hook}</p>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Estrutura do roteiro</p>
                  <ol className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="Gancho, dor, prova, oferta e CTA">
                    {scriptSteps.map((step, stepIndex) => (
                      <li key={step} className="flex items-center gap-1.5">
                        <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-foreground">{step}</span>
                        {stepIndex < scriptSteps.length - 1 && <ArrowRight size={13} className="text-muted-foreground" aria-hidden="true" />}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-white/12 bg-[#002942]/75 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Painel ilustrativo</p>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">Exemplo</span>
                    </div>
                    <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">ROAS</dt>
                        <dd className="mt-1 font-display text-2xl text-foreground">{item.metrics.roas}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">CPA</dt>
                        <dd className="mt-1 font-display text-2xl text-foreground">{item.metrics.cpa}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">CTR</dt>
                        <dd className="mt-1 font-display text-2xl text-foreground">{item.metrics.ctr}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">Valores de exemplo. Não são resultado de cliente nem de campanha real.</p>
                  </div>

                  <h4 className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Leitura da Alliance</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.reading}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <strong className="font-semibold text-foreground">Próximo teste:</strong> {item.nextTest}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-base leading-relaxed text-muted-foreground">
            Quer esse formato aplicado ao seu produto?{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Peça o diagnóstico grátis e mostre seu criativo atual
            </a>.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Bastidores e análises também estão no{' '}
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              canal da Alliance no YouTube
            </a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── O que você recebe ─── */
function Deliverables() {
  const items = [
    { icon: FileText, title: 'Roteiro do criativo', desc: 'Gancho, dor, prova, oferta e CTA escritos antes da produção.' },
    { icon: Film, title: 'Vídeo vertical pronto para testar', desc: 'Arquivo pensado para Meta Ads, TikTok e YouTube, sem retrabalho de formato.' },
    { icon: Layers, title: 'Variações de gancho para teste A/B', desc: 'Aberturas diferentes para comparar CTR e descobrir o que para o dedo.' },
    { icon: MessageCircle, title: 'Legendas dinâmicas', desc: 'Texto na tela para prender quem assiste sem som e reforçar a mensagem.' },
    { icon: ImageIcon, title: 'Capa/thumbnail quando aplicável', desc: 'Abertura visual coerente com a promessa do criativo e da plataforma.' },
    { icon: BarChart3, title: 'Leitura de performance', desc: 'ROAS, CPA e CTR lidos com recomendação objetiva do próximo teste.' },
  ]
  return (
    <section id="o-que-voce-recebe" className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-entregaveis">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">O que você recebe</p>
          <h2 id="titulo-entregaveis" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Você recebe o criativo. <em className="text-muted-foreground">E a lógica por trás dele.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Não é um vídeo solto para postar e torcer. É um ativo construído para testar, medir e decidir a próxima variação.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} stagger={i * 0.08} className="h-full">
              <div className="liquid-glass group h-full rounded-3xl border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110">
                  <item.icon size={21} className="text-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="font-display text-3xl leading-tight text-foreground sm:text-4xl">Você não recebe um arquivo. Você recebe um ativo de teste.</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Comece pelo diagnóstico: a gente olha seu criativo atual e aponta a primeira hipótese de teste.{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Pedir diagnóstico grátis
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Para quem é / não é ─── */
function Audience() {
  const yes = [
    'Já anuncia no Meta Ads, TikTok ou YouTube — ou está prestes a começar',
    'Precisa de criativos novos para testar sem depender de palpite',
    'Quer ler ROAS, CPA e CTR para decidir o próximo passo',
  ]
  const no = [
    'Procura só um “videozinho bonito”, sem objetivo de venda',
    'Quer garantia de ROAS antes de testar qualquer coisa',
    'Não quer olhar os resultados nem ajustar o próximo criativo',
  ]
  return (
    <section className="section-darker px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-publico">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Para quem é</p>
          <h2 id="titulo-publico" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Direto ao ponto: <em className="text-muted-foreground">é para você?</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="liquid-glass h-full rounded-3xl border border-white/12 p-8">
              <h3 className="font-display text-3xl text-foreground">É para você que</h3>
              <ul className="mt-6 space-y-4">
                {yes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-foreground" aria-hidden="true">
                      <Check size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal stagger={0.12} className="h-full">
            <div className="liquid-glass h-full rounded-3xl border border-red-400/15 p-8">
              <h3 className="font-display text-3xl text-foreground">Não é para você que</h3>
              <ul className="mt-6 space-y-4">
                {no.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-400/10 text-red-200" aria-hidden="true">
                      <X size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            Se você se encaixa no primeiro grupo, o próximo passo é simples:{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              pedir o diagnóstico grátis do seu criativo
            </a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Processo ─── */
function Process() {
  const steps = [
    { number: '01', icon: Search, title: 'Diagnóstico grátis do criativo atual', desc: 'Você envia o criativo ou o link da campanha. A gente aponta onde gancho, prova ou CTA enfraquece a venda.' },
    { number: '02', icon: Compass, title: 'Roteiro e gancho aprovados', desc: 'Antes de produzir, você aprova a tese, a abertura dos primeiros 3 segundos e a estrutura completa.' },
    { number: '03', icon: Film, title: 'Produção do criativo', desc: 'Vídeo pronto para testar, com legendas dinâmicas e variações de gancho para comparar.' },
    { number: '04', icon: BarChart3, title: 'Leitura das métricas e próximo teste', desc: 'ROAS, CPA e CTR viram uma decisão: o que manter, o que trocar e qual variação testar depois.' },
  ]
  return (
    <section id="processo" className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-processo">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Processo</p>
          <h2 id="titulo-processo" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Do criativo atual ao próximo teste, <em className="text-muted-foreground">sem chute.</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} stagger={i * 0.1} className="h-full">
              <div className="liquid-glass group relative h-full overflow-hidden rounded-3xl border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1">
                <span className="absolute right-4 top-3 font-display text-6xl text-white/[0.05] transition-colors duration-500 group-hover:text-white/[0.12]" aria-hidden="true">
                  {step.number}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110">
                  <step.icon size={21} className="text-foreground" aria-hidden="true" />
                </div>
                <h3 className="relative mt-6 font-display text-2xl text-foreground">{step.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            O primeiro passo não custa nada e já mostra onde o seu criativo está perdendo atenção.{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Começar pelo diagnóstico grátis
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Formas de começar ─── */
function WaysToStart() {
  const plans = [
    {
      icon: Shield,
      badge: 'Porta de entrada',
      title: 'Diagnóstico grátis',
      desc: 'Análise do seu criativo atual para encontrar o primeiro ajuste: gancho, prova, oferta ou CTA.',
      cta: 'Pedir diagnóstico grátis',
      href: WHATSAPP_URL,
      featured: true,
    },
    {
      icon: Play,
      badge: 'Para validar',
      title: 'Pacote de teste',
      desc: 'Os primeiros criativos para validar uma tese com variações de gancho e leitura de resultado.',
      cta: 'Pedir proposta do pacote de teste',
      href: waLink('Olá! Vim pelo site da Alliance Estúdio Criativo e quero uma proposta para o Pacote de teste de criativos.'),
      featured: false,
    },
    {
      icon: Repeat,
      badge: 'Para escalar',
      title: 'Produção recorrente',
      desc: 'Criativos novos em ritmo contínuo para não deixar a campanha sem variação enquanto você escala.',
      cta: 'Pedir proposta de produção recorrente',
      href: waLink('Olá! Vim pelo site da Alliance Estúdio Criativo e quero uma proposta para produção recorrente de criativos.'),
      featured: false,
    },
  ]
  return (
    <section className="section-darker px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-comecar">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Formas de começar</p>
          <h2 id="titulo-comecar" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Comece pelo diagnóstico. <em className="text-muted-foreground">Depois a gente monta a proposta.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Valor, quantidade de vídeos e prazo entram na proposta conforme escopo, formato e momento da campanha.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.title} stagger={i * 0.12} className="h-full">
              <div className={`liquid-glass flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 hover:bg-white/[0.06] hover:-translate-y-1 sm:p-8 ${plan.featured ? 'border-white/25 shadow-2xl shadow-black/30' : 'border-white/10 hover:border-white/25'}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">{plan.badge}</span>
                  <plan.icon size={22} className="text-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-3xl text-foreground">{plan.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${plan.cta} pelo WhatsApp`}
                  className={`mt-7 flex items-center justify-center gap-2 rounded-full px-6 py-4 text-center text-base font-bold transition-all duration-300 hover:scale-[1.02] ${plan.featured ? 'bg-[#25D366] text-white shadow-xl shadow-[#25D366]/20 hover:shadow-[#25D366]/35' : 'liquid-glass border border-white/15 text-foreground hover:border-white/30'}`}
                >
                  <MessageCircle size={19} aria-hidden="true" /> {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Serviços complementares ─── */
function ComplementaryServices() {
  const services = [
    { icon: LayoutTemplate, title: 'Landing pages que convertem', desc: 'Página rápida, pensada para o celular, com WhatsApp a um toque para receber o clique do anúncio.' },
    { icon: Video, title: 'Edição de vídeos', desc: 'Reels e vídeos de serviço com ritmo, legendas e gancho para prender o scroll.' },
    { icon: FileText, title: 'Projetista e design para redes sociais', desc: 'Arte e identidade visual para Instagram, TikTok e YouTube: posts, capas e peças com cara de marca pronta para vender.' },
    { icon: Film, title: 'Audiovisual sob demanda', desc: 'Captação e edição quando o negócio precisa de material novo, sem contratar equipe própria.' },
  ]
  return (
    <section className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-complementares">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Serviços complementares</p>
          <h2 id="titulo-complementares" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            E, se precisar, <em className="text-muted-foreground">a gente completa a estrutura.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            O foco desta página é criativo de vídeo para anúncio. Estes serviços entram como apoio quando a página, o perfil ou o material também estão travando a venda.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} stagger={i * 0.08} className="h-full">
              <div className="liquid-glass group h-full rounded-3xl border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110">
                  <service.icon size={21} className="text-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            Não sabe se o problema está no criativo, na página ou no perfil?{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Peça o diagnóstico grátis e a gente separa o que ajustar
            </a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── FAQ ─── */
const faqs = [
  {
    question: 'Vocês garantem ROAS?',
    answer: 'Não. ROAS depende de oferta, página, verba, público e momento do mercado. Nosso trabalho é método, teste e leitura de ROAS, CPA e CTR para decidir o próximo passo com menos achismo.',
  },
  {
    question: 'Preciso aparecer no vídeo?',
    answer: 'Não necessariamente. Dependendo do produto e da plataforma, o roteiro pode usar demonstração do produto, bastidor, tela, narração ou outro formato. A escolha entra na proposta de roteiro.',
  },
  {
    question: 'Vocês fazem só o roteiro?',
    answer: 'É possível começar pelo roteiro, mas a entrega completa inclui o criativo, as variações de gancho e a leitura de performance. Assim você sai com um ativo de teste, não apenas com um texto.',
  },
  {
    question: 'Quais plataformas vocês atendem?',
    answer: 'Meta Ads (Facebook e Instagram), TikTok e YouTube. O formato, a duração e a capa são pensados para cada plataforma.',
  },
  {
    question: 'Como funciona o diagnóstico grátis?',
    answer: 'Você chama no WhatsApp, envia o criativo atual ou o link da campanha e conta onde sente a trava. A gente aponta os primeiros ajustes de gancho, prova, oferta ou CTA, sem custo e sem compromisso.',
  },
  {
    question: 'As métricas do portfólio são reais?',
    answer: 'Não. As métricas exibidas nesta página são demonstrações ilustrativas do formato de entrega e de leitura. Elas servem para mostrar como analisamos ROAS, CPA e CTR — não são resultado de cliente.',
  },
]

function Faq() {
  return (
    <section id="faq" className="section-darker px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-faq">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Perguntas frequentes</p>
          <h2 id="titulo-faq" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Antes de anunciar mais, <em className="text-muted-foreground">tire a dúvida certa.</em>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} stagger={i * 0.06}>
              <details className="group liquid-glass rounded-3xl border border-white/10 px-6 py-5 transition-colors duration-300 open:border-white/25 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-foreground sm:text-2xl" aria-label={`Abrir resposta: ${faq.question}`}>
                  <span>{faq.question}</span>
                  <ChevronDown size={22} className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            Sua dúvida é sobre um criativo específico?{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Mande o link ou o arquivo no diagnóstico grátis
            </a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── CTA Final ─── */
function FinalCTA() {
  return (
    <section className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-final">
      <Reveal type="scale">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.04] backdrop-blur-md">
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-purple-400 to-transparent" aria-hidden="true" />
          <div className="p-8 text-center sm:p-12 md:p-16">
            <span className="mb-6 block font-display text-5xl text-muted-foreground" aria-hidden="true">✦</span>
            <h2 id="titulo-final" className="font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Antes de aumentar a verba, <em className="text-muted-foreground">descubra se o problema é o criativo.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Envie seu criativo atual ou conte onde a campanha trava. A gente lê o gancho, a prova e o CTA e aponta o primeiro ajuste.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pedir diagnóstico grátis agora pelo WhatsApp"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-9 py-5 text-lg font-bold text-white shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-[1.04] hover:shadow-[#25D366]/50 sm:w-auto"
              >
                <MessageCircle size={24} aria-hidden="true" /> Pedir diagnóstico grátis agora
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label={`Enviar e-mail para ${EMAIL}`}
                className="liquid-glass flex w-full items-center justify-center gap-2 rounded-full px-8 py-5 text-base font-semibold text-foreground transition-all duration-300 hover:border-white/30 hover:scale-[1.03] sm:w-auto"
              >
                <Mail size={19} aria-hidden="true" /> {EMAIL}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="section-footer border-t border-white/5 px-5 py-14 sm:px-6" aria-label="Rodapé">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">
        <div>
          <p className="font-display text-2xl text-foreground">Alliance<sup className="text-xs align-super">®</sup> <span className="text-lg text-muted-foreground">Estúdio Criativo</span></p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Criativos de vídeo para Meta Ads, TikTok e YouTube — com roteiro, prova, CTA claro e leitura de ROAS, CPA e CTR.
          </p>
        </div>

        <nav aria-label="Contatos e canal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-white/80" aria-label="Canal da Alliance Estúdio Criativo no YouTube">
            <Youtube size={18} aria-hidden="true" /> @AllianceEstudio
          </a>
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-white/80" aria-label={`Enviar e-mail para ${EMAIL}`}>
            <Mail size={17} aria-hidden="true" /> {EMAIL}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-white/80" aria-label="Chamar a Alliance Estúdio Criativo no WhatsApp">
            <MessageCircle size={17} aria-hidden="true" /> +55 11 98918-7304
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Alliance Estúdio Criativo. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

/* ─── WhatsApp flutuante (desktop/tablet) + barra fixa (mobile) ─── */
function WhatsAppContacts() {
  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir diagnóstico grátis no WhatsApp"
        className="group fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 active:scale-95 sm:flex"
      >
        <MessageCircle size={28} aria-hidden="true" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg border border-white/10 bg-[#002942]/95 px-4 py-2 text-sm font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          Diagnóstico grátis
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#002942]/95 px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir diagnóstico grátis no WhatsApp"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-base font-bold text-white shadow-xl shadow-[#25D366]/25 transition-transform duration-300 active:scale-[0.98]"
        >
          <MessageCircle size={20} aria-hidden="true" /> Diagnóstico grátis no WhatsApp
        </a>
      </div>
    </>
  )
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip pb-[76px] text-foreground sm:pb-0">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#002942]">
        Pular para o conteúdo
      </a>
      <VideoBackground />
      <Header />
      <main id="conteudo" className="relative z-10">
        <Hero />
        <Pain />
        <Demonstration />
        <Deliverables />
        <Audience />
        <Process />
        <WaysToStart />
        <ComplementaryServices />
        <Faq />
        <FinalCTA />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <WhatsAppContacts />
    </div>
  )
}
