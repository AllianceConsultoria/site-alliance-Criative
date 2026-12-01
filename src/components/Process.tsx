import { Compass, FileText, Film, Award } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Briefing & Estratégia',
    description: 'Analisamos seus concorrentes, seu público-alvo e o funil de vendas atual. Definimos a tese de criativos que será testada.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Roteiros de Alta Conversão',
    description: 'Escrevemos roteiros focados em ganchos fortes de 3 segundos, abordando dores e desejos reais dos seus leads.',
  },
  {
    number: '03',
    icon: Film,
    title: 'Filmagem & Edição Cinematográfica',
    description: 'Captação profissional e edição com ritmo acelerado, legendas dinâmicas e design de áudio imersivo.',
  },
  {
    number: '04',
    icon: Award,
    title: 'Ajuste e entrega',
    description: 'Você aprova o que foi feito e aponta o que quer mudar. Ajustamos os ganchos e a página antes de publicar.',
  },
]

export default function Process() {
  return (
    <section id="processo" className="px-6 py-24 md:py-32 bg-secondary/20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            O Caminho da Escala
          </label>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Como trabalhamos para <em className="text-muted-foreground not-italic">gerar faturamento.</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Card */}
              <div className="liquid-glass h-full rounded-3xl border border-white/10 p-8 transition-all duration-300 hover:border-white/25 hover:bg-white/10">
                <div className="flex justify-between items-start">
                  <div className="liquid-glass flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10">
                    <step.icon size={20} className="text-foreground transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="font-display text-4xl font-normal text-muted-foreground/30 group-hover:text-muted-foreground transition-colors duration-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-normal text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
