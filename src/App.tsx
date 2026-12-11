import { type ReactNode } from 'react'
import {
  ArrowRight, Play, Video, LayoutTemplate,
  Compass, FileText, Film, Award, TrendingUp, Eye, Zap,
  MessageCircle, Shield, BarChart3,
} from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const TALLY_URL = 'https://tally.so/r/2E91oV'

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
    <div className="video-bg">
      <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-fallback.jpg" src="/videos/hero.mp4" aria-label="Vídeo de fundo Alliance Estúdio Criativo — criativos que vendem para Meta Ads, YouTube e TikTok" />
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

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="relative z-10 mx-auto max-w-5xl">
        <span className="animate-fade-up liquid-glass mb-8 inline-block rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-foreground/80">
          Alliance Estúdio Criativo
        </span>
        <h1 className="animate-fade-up-1 font-display text-5xl font-normal leading-[0.95] tracking-tight sm:text-7xl md:text-[5.5rem]">
          Sites e vídeos que{' '}
          <em className="text-muted-foreground not-italic">trazem cliente</em>{' '}
          pro seu WhatsApp.
        </h1>
        <p className="animate-fade-up-2 mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Fazemos um diagnóstico gratuito da sua presença digital e mostramos o que dá para melhorar em páginas, vídeos e criativos. Sem custo e sem compromisso.
        </p>
        <div className="animate-fade-up-3 mt-12 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
          <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="liquid-glass flex items-center gap-3 rounded-full px-12 py-6 text-lg font-semibold text-foreground transition-all duration-300 hover:scale-[1.04] hover:border-white/30 animate-pulse-border">
            Quero meu diagnóstico grátis <ArrowRight size={22} />
          </a>
        </div>
        <p className="animate-fade-up-4 mt-6 text-sm text-muted-foreground/60">
          100% gratuito · Sem compromisso · Atendimento direto
        </p>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-fade-up-4">
        <div className="h-8 w-5 rounded-full border-2 border-white/20 p-1">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  )
}

/* ─── Problema ─── */
function Problem() {
  return (
    <section className="section-dark px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-4xl text-center">
        <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">O problema</label>
        <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
          Site e vídeo <em className="text-muted-foreground not-italic">bonitos</em> não{' '}
          <em className="text-muted-foreground not-italic">trazem cliente.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          O cliente pesquisa antes de comprar. Se você não aparece, se a página é lenta ou se o vídeo não prende a atenção, ele vai para o concorrente. A gente cuida dessas três coisas.
        </p>
      </Reveal>
      <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
        {[
          { icon: Eye, title: 'Gatilhos fracos', desc: 'Os primeiros 3 segundos não prendem a atenção. O lead passa direto.' },
          { icon: TrendingUp, title: 'Contato que não fecha', desc: 'Você recebe mensagem, mas ninguém compra. O problema costuma estar na página e na mensagem.' },
          { icon: Zap, title: 'Sem escala', desc: 'Campanhas que funcionam no começo travam porque não há variação para testar.' },
        ].map((item, i) => (
          <Reveal key={item.title} stagger={i * 0.15}>
            <div className="liquid-glass rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:border-red-500/20 hover:bg-white/[0.06]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <item.icon size={20} className="text-red-400/70" />
              </div>
              <h3 className="mt-6 font-display text-xl text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ─── Serviços ─── */
function Services() {
  const services = [
    { icon: LayoutTemplate, title: 'Páginas que convertem', desc: 'Landing page rápida, pensada pro celular, com WhatsApp a um toque e otimizada pro Google.' },
    { icon: Video, title: 'Edição de vídeos', desc: 'Reels e vídeos de serviço com gancho nos primeiros segundos, legendas e ritmo que prendem o scroll.' },
    { icon: Play, title: 'Criativos para anúncios', desc: 'Peças verticais pra Meta, TikTok e YouTube prontas pra testar, com roteiro e tese definidos.' },
    { icon: Film, title: 'Audiovisual sob demanda', desc: 'Captação e edição quando o negócio precisa de material novo, sem contratar equipe própria.' },
    { icon: FileText, title: 'Projetista de redes sociais', desc: 'Arte e identidade visual para Instagram/TikTok/YouTube: posts, capas, criativos e peças que deixam seu perfil com cara de marca pronta para vender.' },
  ]
  return (
    <section className="section-darker px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">O que fazemos</label>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Tudo o que faz cliente chegar <em className="text-muted-foreground not-italic">até você.</em>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} stagger={i * 0.15}>
              <div className="liquid-glass group rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-2">
                <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <s.icon size={22} className="text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Como Funciona ─── */
function HowItWorks() {
  const steps = [
    { number: '01', icon: Compass, title: 'Conversa', desc: 'Você conta o que vende, para quem vende e onde está perdendo cliente.' },
    { number: '02', icon: BarChart3, title: 'Diagnóstico', desc: 'Olhamos sua página, seus vídeos e seus criativos e apontamos o que trava a venda.' },
    { number: '03', icon: Film, title: 'Proposta', desc: 'Mostramos o que dá para fazer e qual pacote faz sentido para o seu momento.' },
    { number: '04', icon: Award, title: 'Entrega', desc: 'Produzimos e publicamos, com ajustes até você aprovar.' },
  ]
  return (
    <section className="section-dark px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Como funciona</label>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Do diagnóstico à <em className="text-muted-foreground not-italic">escala.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
            Seu diagnóstico é 100% gratuito e sem compromisso. Você sai da conversa sabendo o que ajustar.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} stagger={i * 0.12}>
              <div className="liquid-glass group relative rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1">
                <span className="absolute right-4 top-4 font-display text-5xl text-white/[0.04] transition-colors duration-500 group-hover:text-white/[0.12]">
                  {step.number}
                </span>
                <div className="liquid-glass flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110">
                  <step.icon size={20} className="text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-xl text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Formulário (Tally) ─── */
function LeadForm() {
  return (
    <section id="formulario" className="section-form relative px-6 py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-3xl">
        <Reveal className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-5 py-2 text-sm text-gold-400">
            <Shield size={16} /> Diagnóstico 100% gratuito
          </div>
          <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Receba seu diagnóstico <em className="text-muted-foreground not-italic">grátis.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Clique no botão abaixo, conte um pouco sobre seu projeto e receba um diagnóstico da sua presença digital. Sem custo e sem compromisso.
          </p>
        </Reveal>

        <Reveal type="scale" className="mt-12">
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-8 backdrop-blur-md sm:p-12" style={{ boxShadow: '0 0 80px rgba(255,255,255,0.02), inset 0 1px 1px rgba(255,255,255,0.06)' }}>
            {/* Lista de benefícios */}
            <div className="mx-auto mb-10 grid max-w-md gap-4">
              {[
                'Olhamos sua página e seus vídeos com atenção',
                'Apontamos o que está afastando o cliente',
                'Sugestões práticas para o seu momento',
                'Atendimento direto pelo WhatsApp',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3 w-3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  {item}
                </div>
              ))}
            </div>

            {/* BOTÃO CTA — GRANDE */}
            <a
              href={TALLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-10 py-6 text-xl font-bold text-background transition-all duration-300 hover:scale-[1.02] hover:bg-white/90 hover:shadow-2xl hover:shadow-white/10"
            >
              🔍 Receber Diagnóstico Grátis
              <ArrowRight size={22} />
            </a>

            <p className="mt-4 text-center text-xs text-muted-foreground/50">
              100% gratuito · Sem compromisso · Sem spam
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── CTA Final ─── */
function FinalCTA() {
  return (
    <section className="section-dark px-6 py-24 md:py-32">
      <Reveal type="scale">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-md">
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          <div className="p-12 text-center md:p-16">
            <span className="mb-6 block text-5xl">✦</span>
            <h2 className="font-display text-3xl font-normal leading-[0.95] tracking-tight sm:text-5xl">Ainda com dúvida?</h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
              Fale direto com a gente pelo WhatsApp e conte o que você precisa. A gente olha o seu caso e te diz o que dá para fazer.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a href={`https://wa.me/5511989187304?text=${encodeURIComponent('Olá! Vim pelo site e quero um diagnóstico gratuito da minha presença digital.')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-5 text-lg font-bold text-white shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-[1.04] hover:shadow-[#25D366]/50">
                <MessageCircle size={24} /> Falar agora no WhatsApp
              </a>
              <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="liquid-glass flex items-center gap-2 rounded-full px-8 py-5 text-base font-medium text-foreground transition-all duration-300 hover:scale-[1.03] hover:border-white/25">
                Preencher formulário
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ─── WhatsApp ─── */
function WhatsAppFloat() {
  return (
    <a href={`https://wa.me/5511989187304?text=${encodeURIComponent('Olá! Vim pelo site e quero um diagnóstico gratuito da minha presença digital.')}`} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-6 active:scale-95 group">
      <MessageCircle size={28} className="group-hover:animate-bounce" />
      <span className="absolute right-16 whitespace-nowrap rounded-lg bg-background/90 px-4 py-2 text-sm font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 border border-white/10 pointer-events-none">Falar com o Kleber</span>
    </a>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="section-footer border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <p className="font-display text-xl text-foreground">Alliance<sup className="text-xs">®</sup></p>
        <p className="text-xs text-muted-foreground">Sites, vídeos e criativos que trazem cliente pro WhatsApp.</p>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Alliance Estúdio Criativo. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="relative min-h-screen text-foreground">
      <VideoBackground />
      <Hero />
      <Problem />
      <Services />
      <section className="section-dark px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Portfólio</label>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
              Cases e criativos que vendem
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Reveal key="1" stagger={0.1}>
              <div className="liquid-glass group rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-2">
                <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Eye size={22} className="text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-foreground">Meta Ads</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Gancho nos primeiros 3 segundos, prova social e CTA claro. Exemplo: ROAS +150%, CPA -40%, CTR 4.2% (demonstração).</p>
              </div>
            </Reveal>
            <Reveal key="2" stagger={0.2}>
              <div className="liquid-glass group rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-2">
                <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <TrendingUp size={22} className="text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-foreground">TikTok</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Roteiro vertical, legendas dinâmicas e áudio envolvente. Exemplo: ROAS +120%, CPA -30%, CTR 5.1% (demonstração).</p>
              </div>
            </Reveal>
            <Reveal key="3" stagger={0.3}>
              <div className="liquid-glass group rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-2">
                <div className="liquid-glass flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Zap size={22} className="text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-foreground">YouTube</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Framework de roteiro + análise de performance. Exemplo: ROAS +180%, CPA -45%, CTR 3.8% (demonstração).</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <HowItWorks />
      <LeadForm />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
