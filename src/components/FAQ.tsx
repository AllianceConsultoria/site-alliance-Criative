import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'Como funciona o orçamento?',
    answer: 'Você chama no WhatsApp ou preenche o formulário com o que precisa (criativos, vídeos, landing page ou pacote completo). A partir disso, eu entendo seu objetivo e te respondo com a proposta ideal.',
  },
  {
    question: 'Qual é o prazo de entrega?',
    answer: 'A landing page do pacote START sai em até 5 dias úteis. Com criativos e vídeos, o prazo é de até 10 dias úteis após a aprovação do briefing e dos roteiros. Escopos maiores têm prazo definido junto com você.',
  },
  {
    question: 'E se eu precisar de alterações no vídeo?',
    answer: 'Você ajusta o roteiro antes da gravação e tem rodadas de ajuste na edição final. O objetivo é o ativo ficar alinhado com a sua marca e com a oferta.',
  },
  {
    question: 'Vocês também fazem a gestão do tráfego pago?',
    answer: 'Nosso foco é criar as páginas, os vídeos, os criativos e as automações. Para gestão de campanhas, indicamos gestores parceiros.',
  },
  {
    question: 'Preciso ter verba de mídia para contratar?',
    answer: 'Não. Os pacotes são de criação e produção: você recebe a página e os vídeos prontos para usar. Se decidir anunciar depois, a gente indica parceiros para cuidar da mídia.',
  },
  {
    question: 'Vocês produzem para qualquer nicho?',
    answer: 'Sim. O briefing inclui análise da concorrência e do seu público. Já produzimos para prestadores de serviços, comércio, clínicas, imobiliária e SaaS.',
  },
  {
    question: 'Em quais formatos os vídeos são entregues?',
    answer: 'Em MP4 ou MOV nos formatos 9:16 (Reels, TikTok, Shorts), 1:1 (feed quadrado) e 16:9 (YouTube horizontal). A entrega é feita por link do Google Drive ou Frame.io.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="px-6 py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Dúvidas Frequentes
          </label>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Perguntas <em className="text-muted-foreground not-italic">Frequentes.</em>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="liquid-glass rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex w-full items-center justify-between p-6 text-left text-foreground hover:bg-white/5 transition-colors focus:outline-none"
                >
                  <span className="text-base font-medium pr-4">{faq.question}</span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-white/5' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 text-sm leading-relaxed text-muted-foreground bg-secondary/10">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
