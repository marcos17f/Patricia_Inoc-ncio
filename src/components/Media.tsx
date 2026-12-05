"use client"
import { useEffect, useRef, useState } from "react"

// Reproduz só quando visível, para não carregar todos os vídeos de uma vez.
// Com `sound`, mostra um botão de som: liga o áudio deste vídeo e silencia qualquer outro que estivesse com som.
export function Media({ id, className = "", eager = false, sound = false }: { id: string; className?: string; eager?: boolean; sound?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else { v.pause(); v.muted = true; setOn(false) }
    }, { threshold: 0.25 })
    io.observe(v)
    const other = (e: Event) => { if ((e as CustomEvent).detail !== v) { v.muted = true; setOn(false) } }
    window.addEventListener("media:sound", other)
    return () => { io.disconnect(); window.removeEventListener("media:sound", other) }
  }, [])
  const toggle = (e: React.MouseEvent) => {
    e.preventDefault() // o botão fica dentro do card, que é um link
    e.stopPropagation()
    const v = ref.current
    if (!v) return
    v.muted = on
    if (!on) window.dispatchEvent(new CustomEvent("media:sound", { detail: v }))
    setOn(!on)
  }
  return (
    <>
      <video ref={ref} className={className} src={`/media/${id}.mp4`} poster={`/media/${id}.jpg`} muted loop playsInline preload={eager ? "auto" : "none"} />
      {sound && <button type="button" className="snd" onClick={toggle} aria-pressed={on} aria-label={on ? "Desligar o som" : "Ligar o som"}>{on ? "🔊 Som ligado" : "🔇 Ouvir a Patricia"}</button>}
    </>
  )
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (el.classList.add("in"), io.disconnect()), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
