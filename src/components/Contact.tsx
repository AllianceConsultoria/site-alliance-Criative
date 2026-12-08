import { useState } from 'react'
import { Mail, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// URL do Apps Script que grava na planilha "Leads Alliance Consultoria" (Google Sheets)
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwI8Fj5h7gI_tP53eh9kZNXW3YbsK2icwsPdAUraYZR03tAcAtJzYm16IwznWf5gmBx/exec'

const inputClass =
  'w-full rounded-xl border border-border bg-secondary/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-muted-foreground focus:outline-none focus:ring-1 focus:ring-muted-foreground/40 transition-colors'

const needs = [
  'Criativos para Meta Ads',
  'Criativos para TikTok/Reels',
  'Vídeos para YouTube',
  'Landing page',
  'Pacote completo (site + vídeos + criativos)',
  'Outro',
]

const platforms = ['Meta Ads', 'TikTok', 'YouTube', 'Google Ads', 'Outra']
const budgets = [
  'Prefiro não informar',
  'Ainda não invisto em anúncios',
  'Até R$ 1 mil',
  'R$ 1 mil a R$ 5 mil',
  'Acima de R$ 5 mil',
]

const emptyForm = {
  nome: '',
  whatsapp: '',
  email: '',
  empresa: '',
  necessidade: 'Criativos para Meta Ads',
  objetivo: '',
  jaAnuncia: 'Não',
  plataforma: '',
  volume: 'Prefiro não informar',
  descricao: '',
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState(emptyForm)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    const plataforma = form.jaAnuncia === 'Sim' ? form.plataforma || 'Outra' : 'Não anuncia'
    const resumo = [
      `WhatsApp: ${form.whatsapp || 'não informado'}`,
      `Precisa de: ${form.necessidade}`,
      `Objetivo: ${form.objetivo || 'não informado'}`,
      `Já anuncia: ${form.jaAnuncia}`,
      `Plataforma: ${plataforma}`,
      `Investimento: ${form.volume}`,
      `Detalhes: ${form.descricao || 'não informado'}`,
    ].join(' | ')

    // Supabase e planilha são destinos independentes: se um falhar, o outro ainda recebe o lead.
    const { error } = await supabase.from('leads').insert([
      {
        nome: form.nome,
        email: form.email || `${form.whatsapp}@whatsapp.local`,
        empresa: form.empresa,
        plataforma,
        volume: form.volume,
        descricao: resumo,
        origem: 'site',
      },
    ])

    const supabaseOk = !error
    if (error) console.error('Erro ao salvar no Supabase:', error)

    let sheetOk = false
    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          nome: form.nome,
          email: form.email,
          empresa: form.empresa,
          telefone: form.whatsapp,
          segmento: form.necessidade,
          mensagem: resumo,
          origem: 'Site Alliance Criativa',
        }),
      })
      sheetOk = response.type === 'opaque' || response.ok
    } catch (e) {
      console.error('Erro ao salvar na planilha:', e)
    }

    if (!supabaseOk && !sheetOk) {
      setStatus('error')
      return
    }

    setStatus('success')
    setForm(emptyForm)
  }

  return (
    <section id="contato" className="px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">Orçamento</label>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Me conta o que você quer{' '}
            <em className="text-muted-foreground not-italic">vender.</em>
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            Preencha o briefing rápido. Eu entendo seu produto e seu objetivo e te respondo no WhatsApp com o orçamento e a melhor direção.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href="https://wa.me/5511989187304?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento.%20Meu%20neg%C3%B3cio%20%C3%A9%3A%20"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass flex items-center gap-4 rounded-2xl px-6 py-4 text-sm text-foreground transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={18} />
              Chamar no WhatsApp: (11) 98918-7304
            </a>
            <a
              href="mailto:allianceconsultoriaal@gmail.com"
              className="liquid-glass flex items-center gap-4 rounded-2xl px-6 py-4 text-sm text-foreground transition-transform hover:scale-[1.02]"
            >
              <Mail size={18} />
              allianceconsultoriaal@gmail.com
            </a>
            <a
              href="https://www.youtube.com/@AllianceEstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass flex items-center gap-4 rounded-2xl px-6 py-4 text-sm text-foreground transition-transform hover:scale-[1.02]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current"><path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"/></svg>
              youtube.com/@AllianceEstudio
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="liquid-glass rounded-3xl border border-white/10 p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Nome</label>
              <input required name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome" className={inputClass} />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</label>
              <input required name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="(11) 99999-9999" className={inputClass} />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">E-mail <span className="normal-case tracking-normal">(opcional)</span></label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="voce@empresa.com" className={inputClass} />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Empresa / nicho</label>
              <input name="empresa" value={form.empresa} onChange={handleChange} placeholder="Ex.: e-commerce de moda" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">O que você precisa?</label>
              <select name="necessidade" value={form.necessidade} onChange={handleChange} className={inputClass}>
                {needs.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Já anuncia?</label>
              <select name="jaAnuncia" value={form.jaAnuncia} onChange={handleChange} className={inputClass}>
                <option value="Não">Não</option>
                <option value="Sim">Sim</option>
              </select>
            </div>
            {form.jaAnuncia === 'Sim' ? (
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Onde anuncia?</label>
                <select name="plataforma" value={form.plataforma} onChange={handleChange} className={inputClass}>
                  <option value="">Selecione</option>
                  {platforms.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            ) : (
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Investimento em anúncios <span className="normal-case tracking-normal">(opcional)</span></label>
                <select name="volume" value={form.volume} onChange={handleChange} className={inputClass}>
                  {budgets.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            )}
            {form.jaAnuncia === 'Sim' && (
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Investimento em anúncios <span className="normal-case tracking-normal">(opcional)</span></label>
                <select name="volume" value={form.volume} onChange={handleChange} className={inputClass}>
                  {budgets.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Qual é o objetivo principal?</label>
              <input name="objetivo" value={form.objetivo} onChange={handleChange} placeholder="Ex.: gerar leads no WhatsApp, vender um produto, lançar oferta..." className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Conte os detalhes do projeto</label>
              <textarea name="descricao" value={form.descricao} onChange={handleChange} rows={4} placeholder="O que você vende, para quem, qual prazo e o que já tentou..." className={inputClass} />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="liquid-glass mt-8 w-full cursor-pointer rounded-full px-8 py-4 text-base text-foreground transition-transform hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'loading' ? 'Enviando…' : 'Receber meu orçamento no WhatsApp'}
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Venda fechada pelo WhatsApp. O formulário serve para eu entender seu projeto antes de te responder.
          </p>

          {status === 'success' && (
            <p className="mt-5 flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 size={16} /> Recebi seu briefing. Vou te responder no WhatsApp com o orçamento.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-5 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} /> Algo deu errado. Chame direto no WhatsApp: (11) 98918-7304.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
