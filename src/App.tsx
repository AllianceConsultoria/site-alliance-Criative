import { type ReactNode } from 'react'
import {
  ArrowRight, Play, Video, LayoutTemplate,
  Compass, FileText, Film, Award, TrendingUp, Eye, Zap,
  MessageCircle, Shield, BarChart3, Check, X, ChevronDown,
  Search, Layers, Image as ImageIcon, Youtube, Mail, Repeat,
  MonitorSmartphone, Scissors, Palette, Clapperboard, FileSearch,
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
    { href: '#criativos', label: 'Criativos' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#o-que-voce-recebe', label: 'O que você recebe' },
    { href: '#processo', label: 'Processo' },
    { href: '#blog', label: 'Blog' },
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#002942]/40 via-transparent to-transparent" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <span className="hero-instant liquid-glass mb-8 inline-block rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
          Criativos para Meta Ads • TikTok • YouTube + Landing Pages
        </span>
        <h1 id="titulo-hero" className="hero-instant-1 font-display text-[2.65rem] font-normal leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Seu anúncio não precisa de mais verba. <em className="text-white/85">Precisa de um criativo que pare o dedo.</em>
        </h1>
        <p className="hero-instant-2 mx-auto mt-7 max-w-3xl text-base font-medium leading-relaxed text-white/85 sm:text-xl">
          Produzimos vídeos de alta conversão com gancho nos primeiros 3 segundos, roteiro que vende e leitura de ROAS, CPA e CTR para você saber o que testar depois — sem achismo.
        </p>
        <div className="hero-instant-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
            href="#criativos"
            aria-label="Ver a demonstração do trabalho"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-[#002942]/85 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-black/30 backdrop-blur-md transition-all duration-300 hover:border-white/70 hover:bg-[#002942] hover:scale-[1.03] sm:w-auto sm:px-10 sm:py-5"
          >
            <Play size={19} aria-hidden="true" /> Ver a demonstração do trabalho
          </a>
        </div>
        <p className="hero-instant-4 mt-7 text-sm font-medium text-white/80">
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
          <a href="#criativos" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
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
        <img src="/images/bg-pattern.jpg" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-55" />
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
      <img src="/images/bg-pattern.jpg" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-55" />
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
    <section id="criativos" className="section-darker scroll-mt-20 px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-demonstracao">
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

/* ─── Demonstração de cada serviço ─── */
type ServiceDemo = {
  id: string
  icon: typeof FileText
  title: string
  receives: string[]
  audience: string
  text: string
  cta: string
  waMessage: string
  visual: 'roteiro' | 'landing' | 'edicao' | 'design' | 'audiovisual' | 'diagnostico'
}

const serviceDemos: ServiceDemo[] = [
  {
    id: 'roteiro',
    icon: FileText,
    title: 'Roteiro e narração profissional para vídeo de vendas',
    receives: ['Roteiro estruturado por segundos (0–3s gancho, dor, prova, oferta e CTA)', 'Lógica trecho a trecho: por que cada parte fica na tela', 'Texto de narração pronto para voz, legenda ou apresentação direta'],
    audience: 'Para quem já tem o produto, mas o vídeo atual não sustenta a atenção nem a oferta.',
    text: 'Um bom roteiro para vídeo de vendas não começa pelo produto. Começa pelo gancho dos primeiros 3 segundos, que precisa parar o dedo de quem entra no Meta Ads, no TikTok ou no YouTube sem saber que vocês existem. Depois entra a dor, dita com as palavras que o cliente já usa, seguida da prova — demonstração, bastidor, tela ou detalhe visível — e só então a oferta com CTA claro. A narração profissional reforça esse ritmo: frase curta, pausa certa e leitura que conduz ao clique. O cliente também recebe a intenção de cada trecho, para aprovar antes da produção e não descobrir o sentido só depois do vídeo pronto, o que evita retrabalho de gravação e edição. Sem esse esqueleto, edição bonita vira só um vídeo bonito. Com ele, cada segundo tem função e cada variação de gancho vira um teste que dá para comparar pelo CTR.',
    cta: 'Pedir orçamento de roteiro e narração',
    waMessage: 'Olá! Quero orçamento de roteiro e narração profissional para meu vídeo de vendas.',
    visual: 'roteiro',
  },
  {
    id: 'landing-pages',
    icon: MonitorSmartphone,
    title: 'Landing pages e sites profissionais que convertem',
    receives: ['Hero forte: promessa clara, prova e CTA de WhatsApp visível acima da dobra', 'Estrutura mobile-first: prova, oferta, objeções e fechamento em rolagem curta', 'Velocidade e base de SEO: página leve, títulos corretos e leitura rápida no Google'],
    audience: 'Para quem anuncia, mas o clique cai numa página confusa, lenta ou sem chamada para ação.',
    text: 'Criação de sites profissionais e landing page que converte não é página bonita: é página que continua a conversa que o anúncio começou. No celular, o visitante precisa entender em segundos o que você vende, para quem, e o que fazer agora — hero forte, prova visível, oferta objetiva e WhatsApp a um toque. Se a página demora, esconde o preço da conversa ou obriga muita rolagem, o clique se perde antes da venda. Trabalhamos a estrutura para Meta Ads, TikTok e busca no Google: carregamento rápido, títulos claros, prova onde há dúvida e CTA repetido no ritmo certo. O resultado é menos atrito entre o clique e o pedido de orçamento, porque a página responde na ordem da dúvida real do visitante: o que é, para quem é, quanto custa conversar e qual é o próximo passo.',
    cta: 'Pedir landing page profissional',
    waMessage: 'Olá! Quero uma landing page profissional que converte para o meu negócio.',
    visual: 'landing',
  },
  {
    id: 'edicao',
    icon: Scissors,
    title: 'Edição de vídeos, Reels, Shorts e TikTok',
    receives: ['Antes/depois: vídeo cru versus editado com cortes, zoom e ritmo de plataforma', 'Legendas dinâmicas, trilha sonora, capa chamativa e reforço dos 3 primeiros segundos', 'Versão vertical pronta para testar no feed, nos Stories, Reels e Shorts'],
    audience: 'Para quem grava o material, mas o vídeo perde atenção nos primeiros segundos.',
    text: 'Edição de vídeos para redes sociais decide se o conteúdo passa ou para. Em Reels, Shorts e TikTok, os primeiros 3 segundos definem permanência: enquadramento limpo, legenda dinâmica legível sem som, corte no ritmo da fala, zoom com intenção e trilha que não briga com a voz. O antes e depois mostra exatamente o que muda — do material cru para um criativo com gancho visual, capa chamativa e fechamento com CTA. Para Meta Ads, essa mesma base vira peça de teste: você compara aberturas, legendas e ritmo pelo CTR, em vez de trocar de vídeo no escuro a cada semana. Editar bem, aqui, é transformar atenção em clique qualificado, com legenda que se lê no celular, corte que mantém a fala inteligível e capa que combina com a promessa anunciada.',
    cta: 'Pedir orçamento de edição de vídeo',
    waMessage: 'Olá! Quero orçamento de edição de vídeos/Reels para minhas redes sociais.',
    visual: 'edicao',
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Design e identidade visual para redes sociais',
    receives: ['Posts, capas de vídeo e criativos estáticos no mesmo padrão de marca', 'Identidade visual para redes sociais: cores, tipografia e hierarquia consistentes', 'Peças para Instagram e TikTok prontas para vender, não só para combinar no feed'],
    audience: 'Para quem anuncia, mas o perfil passa improviso e enfraquece a confiança da oferta.',
    text: 'Design para Instagram e TikTok funciona quando o cliente reconhece a marca antes de ler a legenda. Identidade visual para redes sociais não é só paleta bonita: é hierarquia clara em cada post, capa de vídeo que explica a promessa em um segundo e criativo estático que sustenta o mesmo padrão quando o vídeo não entra. Isso importa principalmente para quem vende por anúncio, porque quem clica também olha o perfil — e perfil confuso reduz a confiança justamente no momento do contato. Trabalhamos posts, capas e peças no mesmo sistema visual escuro azul/roxo da sua marca, com texto legível no celular e CTA visível. O feed deixa de parecer improviso e passa a parecer operação pronta para vender.',
    cta: 'Pedir design para redes sociais',
    waMessage: 'Olá! Quero design profissional para minhas redes sociais.',
    visual: 'design',
  },
  {
    id: 'audiovisual',
    icon: Clapperboard,
    title: 'Audiovisual sob demanda para empresas',
    receives: ['Fluxo completo: briefing, captação dirigida e edição com legendas e capa', 'Material novo sem montar equipe própria, para campanha, perfil e apresentação', 'Organização do bruto: seleção dos melhores trechos para Reels, anúncios e YouTube'],
    audience: 'Para empresas que precisam produzir com constância, mas não têm equipe interna.',
    text: 'Produção audiovisual para empresas resolve um gargalo comum: a operação precisa de vídeo novo toda semana, mas não tem quem capte, edite e organize o material. O fluxo sob demanda começa no objetivo comercial — vender um produto, explicar um serviço ou abastecer campanhas — e só então define roteiro, plano de captação e edição. O bruto é selecionado com critério: o que entra no anúncio, o que vira Reels, o que sustenta o YouTube e o que fica de backup. Quem recebe, recebe arquivo organizado por uso, com legendas, capa e CTA coerentes com a plataforma. Assim, a empresa mantém presença em vídeo sem contratar estrutura fixa, e cada novo material já nasce sabendo onde vai rodar: anúncio, perfil ou apresentação comercial.',
    cta: 'Pedir orçamento audiovisual',
    waMessage: 'Olá! Quero orçamento de produção audiovisual para minha empresa.',
    visual: 'audiovisual',
  },
  {
    id: 'diagnostico',
    icon: FileSearch,
    title: 'Diagnóstico e leitura de performance do criativo',
    receives: ['Análise do criativo atual: gancho, prova, oferta e CTA trecho a trecho', 'Pontos de perda identificados: onde o dedo escapa e onde o clique não vira contato', 'Leitura ilustrativa de ROAS, CPA e CTR com plano do próximo teste — exemplo, não resultado'],
    audience: 'Para quem já anuncia e quer saber o que ajustar antes de pedir mais criativos.',
    text: 'Diagnóstico de criativo é o mapa antes de gastar de novo. Primeiro olhamos o anúncio que já roda: os 3 primeiros segundos prendem? A prova aparece cedo? A oferta e o CTA são compreensíveis sem som? Depois lemos ROAS, CPA e CTR como conjunto — CTR baixo costuma apontar abertura fraca; clique sem compra costuma apontar quebra entre criativo e página; CPA subindo pode ser fadiga de criativo, não só público. Como reduzir o CPA e como aumentar o ROAS, neste relatório, não são promessas: são hipóteses testáveis. Você recebe os pontos de perda e o próximo teste recomendado, em linguagem direta, para decidir com o gestor de tráfego o que vale testar primeiro, sem trocar tudo de uma vez nem atribuir o resultado a um único fator isolado.',
    cta: 'Pedir diagnóstico grátis',
    waMessage: 'Olá! Vim pelo site da Alliance e quero o diagnóstico grátis do meu criativo.',
    visual: 'diagnostico',
  },
]

function ServiceVisual({ type }: { type: ServiceDemo['visual'] }) {
  const frame = 'relative mt-6 h-48 overflow-hidden rounded-2xl border border-white/10 bg-[#002942]'
  if (type === 'roteiro') {
    return (
      <div className={frame} aria-hidden="true">
        <div className="grid h-full grid-cols-[1fr_auto] items-stretch">
          <div className="flex flex-col justify-between p-4">
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-white/70" />
              <div className="h-2.5 w-1/2 rounded-full bg-white/35" />
              <div className="h-2.5 w-2/3 rounded-full bg-white/25" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['0–3s', 'Dor', 'Prova', 'Oferta', 'CTA'].map((s) => (
                <span key={s} className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-foreground">{s}</span>
              ))}
            </div>
          </div>
          <div className="flex w-24 items-center justify-center border-l border-white/10 bg-white/[0.04]">
            <span className="text-center font-display text-lg leading-tight text-white/80">Roteiro<br />por<br />segundos</span>
          </div>
        </div>
      </div>
    )
  }
  if (type === 'landing') {
    return (
      <div className={`${frame} flex items-end justify-center px-4 pb-0`} aria-hidden="true">
        <div className="flex w-full max-w-[420px] items-end justify-center gap-3">
          <div className="w-36 rounded-t-[1.1rem] border border-b-0 border-white/20 bg-[#001a2b]/95 p-3">
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/30" />
            <div className="h-2 w-4/5 rounded-full bg-white/70" />
            <div className="mt-1.5 h-2 w-3/5 rounded-full bg-white/35" />
            <div className="mt-3 h-5 rounded-full bg-[#25D366]/85" />
            <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/25" />
            <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/20" />
          </div>
          <div className="hidden w-64 rounded-t-xl border border-b-0 border-white/20 bg-[#001a2b]/95 p-3 sm:block">
            <div className="h-2 w-2/5 rounded-full bg-white/70" />
            <div className="mt-1.5 h-1.5 w-1/3 rounded-full bg-white/35" />
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded-md bg-white/10" /><div className="h-8 rounded-md bg-white/15" /><div className="h-8 rounded-md bg-white/10" />
            </div>
            <div className="mt-3 h-5 w-1/2 rounded-full bg-white/70" />
          </div>
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-[#002942]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">Celular + desktop</span>
      </div>
    )
  }
  if (type === 'edicao') {
    return (
      <div className={frame}>
        <video
          className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline preload="metadata"
          poster="/images/hero-fallback.jpg" src="/videos/hero.mp4"
          aria-label="Vídeo de demonstração de edição de vídeo para Reels, Shorts e TikTok"
          tabIndex={-1}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#002942]/70 via-transparent to-[#002942]/40" aria-hidden="true" />
        <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between gap-3">
          <span className="rounded-lg bg-[#002942]/90 px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-white">Cru<span className="block text-[9px] font-medium normal-case tracking-normal text-white/70">antes</span></span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#002942] shadow-xl" aria-hidden="true"><ArrowRight size={18} /></span>
          <span className="rounded-lg bg-[#25D366] px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-xl">Editado<span className="block text-[9px] font-medium normal-case tracking-normal text-white/85">depois</span></span>
        </div>
        <span className="absolute bottom-3 left-3 rounded-lg bg-[#002942]/90 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">Legenda dinâmica • corte • zoom • capa</span>
      </div>
    )
  }
  if (type === 'design') {
    return (
      <div className={`${frame} p-4`} aria-hidden="true">
        <div className="grid h-full grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-gradient-to-br from-blue-500/50 to-purple-500/40 p-2.5">
            <div className="h-1.5 w-2/3 rounded-full bg-white/80" /><div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/50" />
            <div className="mt-3 font-display text-sm text-white">Post</div>
          </div>
          <div className="rounded-xl bg-white/[0.08] p-2.5 ring-1 ring-white/15">
            <div className="h-1.5 w-3/4 rounded-full bg-white/70" /><div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/40" />
            <div className="mt-3 font-display text-sm text-white">Capa</div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-[#002942] to-purple-900/60 p-2.5 ring-1 ring-white/15">
            <div className="h-1.5 w-2/3 rounded-full bg-white/80" /><div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/50" />
            <div className="mt-3 font-display text-sm text-white">Criativo</div>
          </div>
        </div>
      </div>
    )
  }
  if (type === 'audiovisual') {
    return (
      <div className={frame}>
        <img src="/images/bg-pattern.jpg" alt="Bastidor de produção audiovisual para empresas — demonstração de fluxo de captação e edição" className="absolute inset-0 h-full w-full object-cover opacity-60" loading="lazy" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002942] via-[#002942]/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-1.5">
          {['Briefing', 'Captação', 'Edição', 'Legendas', 'Entrega por uso'].map((s) => (
            <span key={s} className="rounded-full bg-[#002942]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">{s}</span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className={`${frame} p-4`} aria-hidden="true">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Relatório ilustrativo</p>
            <p className="mt-1 font-display text-xl text-white">ROAS · CPA · CTR</p>
          </div>
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Exemplo</span>
        </div>
        <div className="space-y-2">
          <div className="h-2 w-11/12 rounded-full bg-white/35" />
          <div className="h-2 w-4/5 rounded-full bg-white/25" />
          <div className="h-2 w-3/5 rounded-full bg-white/15" />
        </div>
        <p className="text-[11px] font-medium text-muted-foreground">Pontos de perda → próximo teste</p>
      </div>
    </div>
  )
}

function ServiceDemonstrations() {
  return (
    <section id="servicos" className="section-dark scroll-mt-20 px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-servicos">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Demonstração de cada serviço</p>
          <h2 id="titulo-servicos" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Serviço por serviço: <em className="text-muted-foreground">o que você recebe, sem letra miúda.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cada bloco abaixo mostra o formato de entrega do serviço, para quem ele serve e o botão direto do assunto. Tudo marcado como demonstração — você aprova o formato antes de investir.
          </p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {serviceDemos.map((service, i) => (
            <Reveal key={service.id} stagger={0.04 * (i % 2)}>
              <article id={service.id} className="liquid-glass scroll-mt-28 rounded-3xl border border-white/12 p-5 transition-colors duration-500 hover:border-white/25 sm:p-8" aria-labelledby={`${service.id}-titulo`}>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-purple-300/35 bg-purple-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-purple-100">Demonstração</span>
                      <service.icon size={24} className="text-foreground" aria-hidden="true" />
                    </div>
                    <ServiceVisual type={service.visual} />
                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">O que você recebe</h4>
                      <ul className="mt-3 space-y-2.5">
                        {service.receives.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                            <Check size={16} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <h3 id={`${service.id}-titulo`} className="font-display text-3xl leading-tight text-foreground sm:text-4xl">{service.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-white/85">{service.audience}</p>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">{service.text}</p>
                    <a
                      href={waLink(service.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta={service.id}
                      aria-label={`${service.cta} — falar no WhatsApp sobre ${service.title}`}
                      className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-center text-base font-bold text-white shadow-xl shadow-[#25D366]/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-[#25D366]/35 sm:w-auto sm:self-start"
                    >
                      <MessageCircle size={20} aria-hidden="true" /> {service.cta}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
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
    { icon: LayoutTemplate, title: 'Landing pages que convertem', desc: 'Página rápida, pensada para o celular, com WhatsApp a um toque para receber o clique do anúncio.', href: '#landing-pages', linkLabel: 'Ver demonstração' },
    { icon: Video, title: 'Edição de vídeos', desc: 'Reels e vídeos de serviço com ritmo, legendas e gancho para prender o scroll.', href: '#edicao', linkLabel: 'Ver antes e depois' },
    { icon: FileText, title: 'Projetista e design para redes sociais', desc: 'Arte e identidade visual para Instagram, TikTok e YouTube: posts, capas e peças com cara de marca pronta para vender.', href: '#design', linkLabel: 'Ver formatos de design' },
    { icon: Film, title: 'Audiovisual sob demanda', desc: 'Captação e edição quando o negócio precisa de material novo, sem contratar equipe própria.', href: '#audiovisual', linkLabel: 'Ver o fluxo' },
  ]
  return (
    <section className="section-dark px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-complementares">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">E, se precisar</p>
          <h2 id="titulo-complementares" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            A gente completa a estrutura. <em className="text-muted-foreground">Veja cada serviço antes de pedir.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Landing page, edição, design e audiovisual já têm demonstração própria acima — com o que você recebe e botão direto. Clique no serviço que está travando sua venda.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} stagger={i * 0.08} className="h-full">
              <a
                href={service.href}
                className="liquid-glass group flex h-full flex-col rounded-3xl border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1"
                aria-label={`Ver demonstração: ${service.title}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110">
                  <service.icon size={21} className="text-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-foreground">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  {service.linkLabel} <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            Não sabe se o problema está no criativo, na página ou no perfil?{' '}
            <a href="#diagnostico" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Comece pela demonstração de diagnóstico
            </a>{' '}
            ou{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              peça o diagnóstico grátis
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
  {
    question: 'Quanto custa um criativo para Meta Ads?',
    answer: 'Depende do escopo: roteiro, produção, variações de gancho e leitura entram na proposta. Não trabalhamos com tabela pública porque cada campanha pede um formato. Peça o diagnóstico grátis e receba a proposta para o seu caso.',
  },
  {
    question: 'Quanto custa uma landing page profissional?',
    answer: 'O valor depende das seções, integrações e do objetivo da página (captura, venda no WhatsApp ou suporte a anúncio). Enviamos proposta fechada após entender seu produto e sua oferta — sem taxa escondida.',
  },
  {
    question: 'Vocês editam Reels e Shorts?',
    answer: 'Sim. Edição de Reels e Shorts com cortes, legendas dinâmicas, zoom com intenção, trilha e capa chamativa, em formato vertical pronto para testar.',
  },
  {
    question: 'Fazem design para Instagram?',
    answer: 'Sim. Design para Instagram e TikTok: posts, capas de vídeo e criativos estáticos em identidade visual consistente, feita para vender — não só para combinar no feed.',
  },
  {
    question: 'Atendem empresas de quais cidades?',
    answer: 'Atendemos online para todo o Brasil. Captação presencial sob demanda é avaliada conforme o projeto; roteiro, edição, landing pages, design e diagnóstico são 100% remotos.',
  },
  {
    question: 'Vocês ajudam a saber como reduzir o CPA e como aumentar o ROAS?',
    answer: 'Ajudamos a ler os sinais: gancho fraco derruba CTR, quebra entre criativo e página derruba conversão e criativo repetido eleva o CPA. A partir disso, recomendamos o próximo teste. Resultado continua dependendo de oferta, verba e mercado — por isso não prometemos número.',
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

/* ─── Blog (artigos internos) ─── */
const blogPosts = [
  {
    id: 'como-reduzir-o-cpa',
    kicker: 'CPA e criativo',
    title: 'Como reduzir o CPA dos seus anúncios trocando o criativo',
    excerpt: 'Quando o CPA sobe, o problema nem sempre é o público. Veja como ler gancho, prova e CTA para encontrar o primeiro ajuste — antes de aumentar a verba.',
    waMessage: 'Olá! Vim pelo artigo "Como reduzir o CPA dos seus anúncios trocando o criativo" e quero o diagnóstico grátis do meu criativo.',
  },
  {
    id: 'gancho-de-3-segundos',
    kicker: 'Gancho e CTR',
    title: 'Gancho de 3 segundos: o que faz o dedo parar no Meta Ads e no TikTok',
    excerpt: 'Abertura fraca derruba CTR e queima impressão. Entenda a estrutura gancho → dor → prova → oferta → CTA e como variar só os 3 primeiros segundos.',
    waMessage: 'Olá! Vim pelo artigo "Gancho de 3 segundos" e quero um roteiro com gancho para meu anúncio.',
  },
  {
    id: 'landing-page-que-converte',
    kicker: 'Página e WhatsApp',
    title: 'Landing page que converte: o que sua página precisa ter para vender no WhatsApp',
    excerpt: 'Hero forte, prova onde há dúvida, oferta clara e WhatsApp a um toque. O checklist de página que continua a conversa que o anúncio começou.',
    waMessage: 'Olá! Vim pelo artigo sobre landing page que converte e quero uma proposta para meu negócio.',
  },
]

function Blog() {
  return (
    <section id="blog" className="section-darker scroll-mt-20 px-5 py-24 sm:px-6 md:py-32" aria-labelledby="titulo-blog">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Blog da Alliance</p>
          <h2 id="titulo-blog" className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Leia rápido. <em className="text-muted-foreground">Teste com método.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Três guias curtos para decidir o próximo criativo com mais clareza: reduzir o CPA, parar o dedo em 3 segundos e transformar clique em conversa no WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.id} stagger={i * 0.1} className="h-full">
              <article id={post.id} className="liquid-glass flex h-full scroll-mt-28 flex-col rounded-3xl border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1" aria-labelledby={`${post.id}-titulo`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{post.kicker}</p>
                <h3 id={`${post.id}-titulo`} className="mt-3 font-display text-2xl leading-snug text-foreground">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <a
                  href={waLink(post.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={`blog-${post.id}`}
                  aria-label={`${post.title} — pedir ajuda pelo WhatsApp`}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  <MessageCircle size={18} aria-hidden="true" /> Quero aplicar isso no meu anúncio
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base text-muted-foreground">
            Prefere que a gente leia seu caso?{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Peça o diagnóstico grátis — sem compromisso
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

        <nav aria-label="Links para serviços" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <a href="#criativos" className="transition-colors hover:text-foreground">Criativos para anúncios</a>
          <a href="#roteiro" className="transition-colors hover:text-foreground">Roteiro e narração</a>
          <a href="#landing-pages" className="transition-colors hover:text-foreground">Landing pages</a>
          <a href="#edicao" className="transition-colors hover:text-foreground">Edição de vídeos</a>
          <a href="#design" className="transition-colors hover:text-foreground">Design para redes sociais</a>
          <a href="#audiovisual" className="transition-colors hover:text-foreground">Audiovisual</a>
          <a href="#diagnostico" className="transition-colors hover:text-foreground">Diagnóstico de performance</a>
          <a href="#blog" className="transition-colors hover:text-foreground">Blog</a>
          <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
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
        <ServiceDemonstrations />
        <Deliverables />
        <Audience />
        <Process />
        <WaysToStart />
        <ComplementaryServices />
        <Faq />
        <Blog />
        <FinalCTA />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <WhatsAppContacts />
    </div>
  )
}
