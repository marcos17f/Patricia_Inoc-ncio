import { Media, Reveal } from "@/components/Media"
import { Agendar, Nav, ScrollScale, Tour } from "@/components/Interactive"
import BuscaImovel from "@/components/BuscaImovel/BuscaImovel"
import WhatsAppChat from "@/components/WhatsAppChat"
import { CRECI, INSTAGRAM, MSG, waLink } from "@/lib/contact"

const wa = (t: string) => waLink(`Olá, Patricia! Tenho interesse em: ${t}.`)

const Card = ({ id, label, sub, className = "", sound = false }: { id: string; label: string; sub: string; className?: string; sound?: boolean }) => (
  <a className={`card ${className}`} href={wa(label)} target="_blank" rel="noreferrer">
    <div className="ph"><Media id={id} sound={sound} /></div>
    <div className="meta"><b>{label}</b><span>{sub}</span></div>
  </a>
)

// Metragens, bairros e preços só entram com dados reais dela.
const scenes = [
  { id: "v/v27", title: "Um endereço à altura do extraordinário.", label: "W Residences", sub: "São Paulo" },
  { id: "v/v28", title: "Cada detalhe pensado para viver bem.", label: "Alto padrão", sub: "Fale com a Patricia" },
  { id: "v/v16", title: "Conforto em cada ambiente.", label: "W Residences", sub: "Áreas de convivência" },
]

const galeria = [["g12", "Cozinha"], ["g36", "Sala de jantar"], ["g45", "Terraço"], ["g23", "Piscina"], ["g6", "Academia"], ["g2", "Spa e sauna"]]

const fatos = [
  ["Especialidade", "Imóveis de alto padrão"],
  ["Empreendimento", "W Residences"],
  ["Registro", CRECI],
]

export default function Home() {
  return (
    <main>
      <Nav />

      <section className="full hero pro" id="inicio">
        <Media id="hero-ia" className="bg" eager />
        <div className="shade" />
        <div className="center top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-logo" src="/logo-t-claro.png" alt="Patrícia Inocêncio · Imóveis de Alto Padrão · CRECI 310455-F" />
          <h1>Criando conexões e bons encontros.</h1>
          <p>Corretora de imóveis de alto padrão. Especialista em W Residences.</p>
          <div className="hero-cta">
            <a className="btn-pill" href={waLink(MSG)} target="_blank" rel="noreferrer">Falar no WhatsApp<i aria-hidden>↗</i></a>
            <a className="btn-pill ghost" href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram @patricia.c.inocencio<i aria-hidden>↗</i></a>
          </div>
        </div>
        <div className="cap"><b>W Residences</b><span>São Paulo</span></div>
              </section>

      <div className="sheet">
        <section className="light" id="atuacao">
          <Reveal>
            <h2 className="big">Imóveis de alto padrão, com atendimento próximo e discreto.</h2>
            <p>Especialista no W Residences.</p>
            <div style={{ marginTop: 40 }}><BuscaImovel /></div>
          </Reveal>
          <div className="wide">
            <ScrollScale><Media id="v/v8" /></ScrollScale>
          </div>
          <div className="pillars">
            <Reveal><h3>Comprar</h3><p>Imóveis de alto padrão selecionados, com visita e acompanhamento em cada etapa.</p></Reveal>
            <Reveal><h3>Vender</h3><p>Um olhar cuidadoso para o seu imóvel e para as pessoas por trás de cada negociação.</p></Reveal>
            <Reveal><h3>Investir</h3><p>Lançamentos e empreendimentos com potencial de valorização.</p></Reveal>
          </div>
        </section>

        <section className="light" id="imoveis">
          <Reveal>
            <h2>W Residences.</h2>
            <p>Conheça o empreendimento em que a Patricia é especialista.</p>
          </Reveal>
          <div className="grid three">
            <Card id="v/v12" label="W Residences" sub="Fale com a Patricia" sound />
            <Card id="v/v19" label="W Residences" sub="Fale com a Patricia" sound />
            <Card id="v/v18" label="W Residences" sub="Fale com a Patricia" sound />
          </div>
        </section>

        <Tour scenes={scenes} />

        <section className="light" id="ambientes">
          <Reveal>
            <h2>W Residences por dentro.</h2>
            <p>Ambientes e áreas comuns, direto do acervo da Patricia.</p>
          </Reveal>
          <div className="grid three gal">
            {galeria.map(([f, l]) => (
              <a key={f} className="card" href={wa(`W Residences, ${l}`)} target="_blank" rel="noreferrer">
                <div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/media/g/${f}.jpg`} alt={l} /></div>
                <div className="meta"><b>{l}</b><span>W Residences · São Paulo</span></div>
              </a>
            ))}
          </div>
        </section>

        <section className="light about" id="sobre">
          <Reveal className="about-grid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="about-photo" src="/media/patricia-sobre.jpg" alt="Patricia Inocêncio, corretora de imóveis" width={1200} height={1200} />
            <div className="about-txt">
              <small>Sobre a Patricia</small>
              <h2>Criando conexões, bons encontros e histórias.</h2>
              <p>Patricia Inocêncio é corretora de imóveis de alto padrão, especialista no W Residences, em São Paulo. {CRECI}.</p>
              <a className="btn-pill" href={waLink(MSG)} target="_blank" rel="noreferrer">Conversar com a Patricia<i aria-hidden>↗</i></a>
            </div>
          </Reveal>
          <dl className="fatos">
            {fatos.map(([k, v]) => (
              <Reveal key={k}><dt>{k}</dt><dd>{v}</dd></Reveal>
            ))}
          </dl>
        </section>

        <section className="full endhero">
          <Media id="v/v33" className="bg" sound />
          <div className="shade" />
          <Reveal className="center top">
            <h2>Seu próximo endereço começa por uma conversa.</h2>
            <p>Me conte o que você procura.</p>
            <a className="btn-pill" href="#contato">Marcar conversa<i aria-hidden>↗</i></a>
          </Reveal>
        </section>

        <section className="agendar" id="contato">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="agendar-bg" src="/media/v/v28.jpg" alt="" />
          <div className="agendar-shade" />
          <div className="agendar-in">
            <Reveal>
              <h2>Marque a conversa</h2>
              <p>Escolha o objetivo, o dia e o horário. A confirmação vem pelo WhatsApp.</p>
            </Reveal>
            <Reveal><Agendar /></Reveal>
          </div>
        </section>

        <footer>
          <div className="row">
            <span>© Patricia Inocêncio · Corretora de Imóveis de Alto Padrão · São Paulo · {CRECI}</span>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">@patricia.c.inocencio</a>
          </div>
          <div className="row credit"><span>Desenvolvido por MarcosLab</span></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="word" src="/logo-t-claro.png" alt="Patrícia Inocêncio · Imóveis de Alto Padrão" />
        </footer>
      </div>

      <WhatsAppChat />
    </main>
  )
}
