import { useState } from 'react'
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// URL do Apps Script que grava na planilha "Leads Alliance Consultoria" (Google Sheets)
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwI8Fj5h7gI_tP53eh9kZNXW3YbsK2icwsPdAUraYZR03tAcAtJzYm16IwznWf5gmBx/exec'

const inputClass =
  'w-full rounded-xl border border-border bg-secondary/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-muted-foreground focus:outline-none focus:ring-1 focus:ring-muted-foreground/40 transition-colors'

const platforms = ['Meta Ads', 'TikTok', 'YouTube', 'Outra']
const volumes = [
  'Prefiro não informar',
  'Ainda não invisto em anúncios',
  'Até R$ 1 mil',
  'R$ 1 mil a R$ 5 mil',
  'Acima de R$ 5 mil',
]
const emptyForm = {
  nome: '',
  email: '',
  empresa: '',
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

    // Supabase e planilha são destinos independentes: se um falhar, o outro ainda recebe o lead.
    const { error } = await supabase.from('leads').insert([
      {
        nome: form.nome,
        email: form.email,
        empresa: form.empresa,
        plataforma: form.jaAnuncia === 'Sim' ? form.plataforma || 'Outra' : 'Não anuncia',
        volume: form.volume,
        descricao: form.descricao,
        origem: 'site',
      },
    ])

    const supabaseOk = !error
    if (error) console.error('Erro ao salvar no Supabase:', error)

    // Envia também para a planilha (Google Sheets via Apps Script) — mesmo fluxo do site de licitação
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
          telefone: '',
          segmento: form.jaAnuncia === 'Sim' ? form.plataforma || 'Outra' : 'Não anuncia',
          mensagem: `Já anuncia: ${form.jaAnuncia} | Investimento: ${form.volume} | ${form.descricao}`,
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
        {/* Texto */}
        <div>
          <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tight sm:text-6xl">
            Vamos ver onde seu negócio está{' '}
            <em className="text-muted-foreground not-italic">perdendo cliente?</em>
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            Conte sobre seu projeto. Fazemos um diagnóstico gratuito da sua presença digital e
            respondemos pelo WhatsApp. Sem custo e sem compromisso.
          </p>

          <div className="mt-10 flex flex-col gap-4">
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
            <a
              href="https://wa.me/5511989187304?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20um%20diagn%C3%B3stico%20gratuito%20da%20minha%20presen%C3%A7a%20digital."
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass flex items-center gap-4 rounded-2xl px-6 py-4 text-sm text-foreground transition-transform hover:scale-[1.02]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current"><path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.37.02 11.99c0 2.11.55 4.17 1.6 5.99L0 24l6.17-1.62a11.95 11.95 0 0 0 5.83 1.49h.01c6.61 0 11.99-5.38 11.99-12 0-3.2-1.25-6.21-3.48-8.39ZM12.01 21.85h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.66.96.98-3.57-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.47-4.45 9.91-9.97 9.91Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
              WhatsApp: (11) 98918-7304
            </a>
          </div>
        </div>

        {/* Formulário */}
        <form
          onSubmit={handleSubmit}
          className="liquid-glass rounded-3xl border border-white/10 p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Nome
              </label>
              <input
                required
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Seu nome"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                E-mail
              </label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="voce@empresa.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Empresa
              </label>
              <input
                name="empresa"
                value={form.empresa}
                onChange={handleChange}
                placeholder="Nome da empresa"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Já anuncia?
              </label>
              <select name="jaAnuncia" value={form.jaAnuncia} onChange={handleChange} className={inputClass}>
                <option value="Não">Não</option>
                <option value="Sim">Sim</option>
              </select>
            </div>
            {form.jaAnuncia === 'Sim' && (
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                  Onde anuncia?
                </label>
                <select name="plataforma" value={form.plataforma} onChange={handleChange} className={inputClass}>
                  {platforms.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Investimento em anúncios <span className="normal-case tracking-normal">(opcional)</span>
              </label>
              <select name="volume" value={form.volume} onChange={handleChange} className={inputClass}>
                {volumes.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Fale sobre seu projeto
              </label>
              <textarea
                name="descricao"
                value={form.descricao}
                onChange={handleChange}
                rows={4}
                placeholder="O que você vende, para quem e o que quer alcançar…"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="liquid-glass mt-8 w-full cursor-pointer rounded-full px-8 py-4 text-base text-foreground transition-transform hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'loading' ? 'Enviando…' : 'Receber meu diagnóstico grátis'}
          </button>

          {status === 'success' && (
            <p className="mt-5 flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 size={16} /> Recebemos seus dados! Vamos analisar e responder pelo WhatsApp.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-5 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} /> Algo deu errado. Envie direto para
              allianceconsultoriaal@gmail.com
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
