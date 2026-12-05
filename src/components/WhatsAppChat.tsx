"use client"
import { useCallback, useEffect, useState } from "react"
import { MSG, waLink } from "@/lib/contact"

// Botão fixo que abre uma janelinha de chat no site; ao enviar, a conversa continua no WhatsApp.
// Qualquer link wa.me da página abre este chat (com a mensagem já preenchida) em vez de sair do site.
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")

  const show = useCallback((msg = "") => {
    setText(msg)
    setOpen(true)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="https://wa.me/"]')
      if (!a) return
      e.preventDefault()
      show(new URL(a.href).searchParams.get("text") ?? "")
    }
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail)
    document.addEventListener("click", onClick)
    window.addEventListener("wa:open", onOpen)
    return () => {
      document.removeEventListener("click", onClick)
      window.removeEventListener("wa:open", onOpen)
    }
  }, [show])

  // Abre sozinho uma vez por visita (só em telas largas: no celular cobriria o conteúdo).
  useEffect(() => {
    if (window.innerWidth < 720) return
    try {
      if (sessionStorage.getItem("wa-seen")) return
    } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem("wa-seen", "1")
      } catch {}
    }, 5000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const send = (e: React.SyntheticEvent) => {
    e.preventDefault()
    window.open(waLink(text.trim() || MSG), "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="wa">
      {open && (
        <form className="wa-box" onSubmit={send} role="dialog" aria-label="Conversar no WhatsApp">
          <header>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="wa-av" src="/media/patricia.jpg" alt="" width={40} height={40} />
            <div>
              <strong>Patricia Inocêncio</strong>
              <small>Corretora de Alto Padrão</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Conte o que você procura e eu te respondo pelo WhatsApp.</p>
          </div>
          <div className="wa-in">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              placeholder="Escreva sua mensagem..."
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e) }}
            />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button
        type="button"
        className="wa-fab"
        onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1") } catch {} }}
        aria-label="Abrir conversa no WhatsApp"
        aria-expanded={open}
      >
        {open ? "×" : /* eslint-disable-next-line @next/next/no-img-element */ <img src="/whatsapp.svg" alt="" width={28} height={28} />}
      </button>
    </div>
  )
}
