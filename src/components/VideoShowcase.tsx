import { Play } from 'lucide-react'

const demos = [
  {
    title: 'Vídeo institucional / industrial',
    label: 'Demo em vídeo',
    description: 'Formato que apresenta serviço com autoridade e visual profissional.',
    src: '/videos/torno.mp4',
    poster: '/images/cnc.jpg',
  },
  {
    title: 'Vídeo cinematográfico de marca',
    label: 'Demo em vídeo',
    description: 'Estética premium para posicionar marca e elevar percepção de valor.',
    src: '/videos/anarq.mp4',
    poster: '/images/landing.jpg',
  },
  {
    title: 'Criativo de impacto para anúncios',
    label: 'Demo em vídeo',
    description: 'Ritmo e atmosfera pensados para capturar atenção nos primeiros segundos.',
    src: '/videos/hero.mp4',
    poster: '/images/shot-alliance.jpg',
  },
]

export default function VideoShowcase() {
  return (
    <section id="demos" className="px-6 py-24 md:py-32 bg-secondary/10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Demonstração</label>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
              Veja o padrão antes de <em className="text-muted-foreground not-italic">fechar.</em>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Alguns exemplos do nível visual que entregamos. O formato final é adaptado ao seu produto, público e objetivo de campanha.
            </p>
          </div>
          <a
            href="https://wa.me/5511989187304?text=Ol%C3%A1!%20Vi%20as%20demos%20no%20site%20e%20quero%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-foreground transition-transform hover:scale-[1.02]"
          >
            <Play size={15} /> Quero um vídeo assim
          </a>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {demos.map((demo) => (
            <article
              key={demo.title}
              className="liquid-glass group overflow-hidden rounded-3xl border border-white/10 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <div className="relative aspect-[9/12] overflow-hidden bg-black/30">
                <video
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  controls
                  preload="metadata"
                  playsInline
                  poster={demo.poster}
                  src={demo.src}
                />
                <span className="liquid-glass absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] uppercase tracking-widest text-foreground">
                  {demo.label}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-normal text-foreground">{demo.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{demo.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
