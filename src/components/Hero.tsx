export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Vídeo de fundo fullscreen */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="/videos/hero.mp4"
      />

      {/* Vinheta sutil para legibilidade (mantém o clima cinematográfico) */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-background/70 via-background/10 to-background" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 pb-32 pt-40 text-center">
        <span className="animate-fade-rise liquid-glass mb-8 rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-foreground/80">
          Alliance Estúdio Criativo
        </span>

        <h1 className="animate-fade-rise max-w-7xl font-display text-5xl font-normal leading-[0.95] tracking-[-2.46px] sm:text-7xl md:text-8xl text-balance">
          Sites e vídeos que{" "}
          <em className="text-muted-foreground not-italic">trazem cliente</em> <br />
          pro seu WhatsApp.
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg text-balance">
          Landing page rápida, otimizada pro Google, com vídeos e criativos prontos pra anúncio. Você recebe tudo publicado, sem precisar contratar equipe própria.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#contato"
            className="liquid-glass cursor-pointer rounded-full border border-white/10 px-14 py-5 text-base text-foreground transition-all duration-300 hover:scale-[1.03] hover:border-white/25"
          >
            Quero meu orçamento
          </a>
          <a
            href="#planos"
            className="cursor-pointer rounded-full px-8 py-5 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            Ver os 3 pacotes →
          </a>
        </div>
        <p className="animate-fade-rise-delay-2 mt-6 text-xs uppercase tracking-widest text-muted-foreground/70">
          Diagnóstico gratuito de 15 min · Sem compromisso
        </p>
      </div>
    </section>
  )
}
