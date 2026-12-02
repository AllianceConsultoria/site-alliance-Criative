import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const phoneNumber = "5511989187304"
  const message = encodeURIComponent("Olá! Vim pelo site e quero um diagnóstico gratuito da minha presença digital.")
  
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-6 active:scale-95 group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={32} className="group-hover:animate-pulse" />
      <span className="absolute right-16 whitespace-nowrap rounded-lg bg-background/90 px-4 py-2 text-sm font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 border border-white/10 pointer-events-none">
        Falar com o Kleber
      </span>
    </a>
  )
}
