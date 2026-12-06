"use client"
import { useEffect, useRef, useState } from "react"
import { waLink } from "@/lib/contact"

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n))

// Chama cb a cada scroll/resize; ignorado com prefers-reduced-motion.
function useScroll(cb: () => void, deps: unknown[] = []) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    cb()
    addEventListener("scroll", cb, { passive: true })
    addEventListener("resize", cb)
    return () => (removeEventListener("scroll", cb), removeEventListener("resize", cb))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Menu claro sobre vídeo, escuro sobre as seções claras.
export function Nav() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const on = () => {
      const top = document.elementsFromPoint(innerWidth / 2, 28).find((e) => e.matches(".hero,.pin,.light,footer"))
      ref.current?.classList.toggle("dark", !!top?.matches(".hero,.pin"))
    }
    on()
    addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [])
  return (
    <nav ref={ref} className="dark">
      <a href="#inicio" className="logo" aria-label="Patrícia Inocêncio">{/* eslint-disable-next-line @next/next/no-img-element */}<img className="nav-ap ap-claro" src="/logo-ap-claro.png" alt="AP" /><img className="nav-ap ap-escuro" src="/logo-ap.png" alt="" aria-hidden /></a>
      <div className="links">
        <a href="#inicio">Início</a>
        <a href="#imoveis">Imóveis</a>
        <a href="#atuacao">Atuação</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </div>
      <a className="btn-pill" href="#contato">Agendar visita<i aria-hidden>↗</i></a>
    </nav>
  )
}

// Elemento que desliza em ritmo diferente do scroll.
export function Parallax({ children, speed = 40, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useScroll(() => {
    const el = ref.current
    if (!el) return // evento de scroll depois de sair da página
    const r = el.getBoundingClientRect()
    el.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * speed}px)`
  })
  return <div ref={ref} className={className}>{children}</div>
}

// Cresce de 86% a 100% conforme entra na tela.
export function ScrollScale({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useScroll(() => {
    const el = ref.current
    if (!el) return
    const p = clamp((innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.9))
    el.style.transform = `scale(${0.86 + 0.14 * p})`
  })
  return <div ref={ref} className="scale">{children}</div>
}

type Scene = { id: string; title: string; label: string; sub: string }

// Seção fixa em tela cheia: o scroll troca a cena (vídeo + título + legenda).
export function Tour({ scenes }: { scenes: Scene[] }) {
  const ref = useRef<HTMLElement>(null)
  const vids = useRef<(HTMLVideoElement | null)[]>([])
  const [i, setI] = useState(0)
  useScroll(() => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    setI(Math.floor(clamp(-r.top / (r.height - innerHeight), 0, 0.999) * scenes.length))
  }, [scenes.length])
  useEffect(() => {
    vids.current.forEach((v, n) => (n === i ? v?.play().catch(() => {}) : v?.pause()))
  }, [i])
  return (
    <section ref={ref} className="tour" style={{ height: `${scenes.length * 100}svh` }}>
      <div className="pin">
        {scenes.map((s, n) => (
          <div key={s.id} className={`scene${n === i ? " on" : ""}`}>
            <video ref={(el) => { vids.current[n] = el }} className="bg" src={`/media/${s.id}.mp4`} poster={`/media/${s.id}.jpg`} muted loop playsInline preload={n < 2 ? "auto" : "none"} />
            <div className="shade" />
            <div className="center top">
              <h2>{s.title}</h2>
            </div>
            <div className="cap"><b>{s.label}</b><span>{s.sub}</span></div>
          </div>
        ))}
      </div>
    </section>
  )
}

const OBJETIVOS = ["Comprar um imóvel", "Vender meu imóvel", "Investir", "Conhecer lançamentos"]
const HORAS = ["9h", "10h30", "14h", "16h"]
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"]

// Agenda uma conversa/visita: monta a mensagem com objetivo, dia, hora e nome e confirma no WhatsApp.
export function Agendar() {
  const [dias, setDias] = useState<Date[]>([])
  const [objetivo, setObjetivo] = useState(OBJETIVOS[0])
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState(HORAS[0])
  const [nome, setNome] = useState("")

  // Datas calculadas no cliente para não divergir do HTML do servidor.
  useEffect(() => {
    const out: Date[] = []
    const d = new Date()
    while (out.length < 6) {
      d.setDate(d.getDate() + 1)
      if (d.getDay() !== 0) out.push(new Date(d))
    }
    setDias(out)
  }, [])

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const d = dias[dia]
    const quando = d ? `${DIAS[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}, às ${hora}` : `às ${hora}`
    const msg = `Olá, Patricia! Sou ${nome.trim()} e quero agendar uma conversa sobre: ${objetivo.toLowerCase()}. Pode ser ${quando}?`
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
  }

  return (
    <form className="agendar-form" onSubmit={enviar}>
      <label>Objetivo
        <select value={objetivo} onChange={(e) => setObjetivo(e.target.value)}>
          {OBJETIVOS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <div className="chips" role="group" aria-label="Dia">
        {dias.map((d, i) => (
          <button type="button" key={i} className={dia === i ? "on" : ""} onClick={() => setDia(i)}>
            <small>{DIAS[d.getDay()]}</small>{d.getDate()}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Horário">
        {HORAS.map((h) => (
          <button type="button" key={h} className={hora === h ? "on" : ""} onClick={() => setHora(h)}>{h}</button>
        ))}
      </div>
      <label>Seu nome
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como posso te chamar?" autoComplete="name" required />
      </label>
      <button type="submit" className="btn-pill">Confirmar pelo WhatsApp<i aria-hidden>↗</i></button>
    </form>
  )
}
