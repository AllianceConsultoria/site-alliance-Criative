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
          Criativos e vídeos que{" "}
          <em className="text-muted-foreground not-italic">fazem seu anúncio</em> <br />
          vender mais.
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg text-balance">
          Para gestores de tráfego, diretores de marketing e donos de e-commerce: produzimos vídeos e criativos para Meta Ads, YouTube e TikTok, com landing pages prontas para converter no WhatsApp.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/5511989187304?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20criativos%2Fv%C3%ADdeos%20para%20meus%20an%C3%BAncios."
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass cursor-pointer rounded-full border border-white/10 px-14 py-5 text-base text-foreground transition-all duration-300 hover:scale-[1.03] hover:border-white/25"
          >
            Pedir orçamento no WhatsApp
          </a>
          <a
            href="#produtos"
            className="cursor-pointer rounded-full px-8 py-5 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            Ver produtos →
          </a>
        </div>
        <p className="animate-fade-rise-delay-2 mt-6 text-xs uppercase tracking-widest text-muted-foreground/70">
          Diagnóstico gratuito · Sem compromisso · Fechamento pelo WhatsApp
        </p>

        <div className="animate-fade-rise-delay-2 mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80">
          <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-foreground/60" />Atendimento direto no WhatsApp</span>
          <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-foreground/60" />Ajustes até você aprovar</span>
          <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-foreground/60" />Entrega publicada e pronta pra vender</span>
        </div>
      </div>
    </section>
  )
}
