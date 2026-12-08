const items = [
  'Landing pages que vendem',
  'Vídeos e criativos profissionais',
  'Portfólio real publicado',
  'Diagnóstico gratuito',
  'Atendimento direto no WhatsApp',
]

export default function TrustBar() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02] py-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6">
        {items.map((item, i) => (
          <div key={item} className="flex items-center gap-6">
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/80">
              {item}
            </span>
            {i < items.length - 1 && (
              <span className="hidden h-1 w-1 rounded-full bg-foreground/30 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
