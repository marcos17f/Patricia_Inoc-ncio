"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Building2, Home, Search, SlidersHorizontal } from "lucide-react";
import ModalFiltros from "./ModalFiltros";
import { montarUrlBusca } from "./montarUrlBusca";
import { LOCALIDADES } from "@/lib/imoveis";
import { FILTROS_VAZIOS, type FiltrosBusca, type Pretensao, type TipoImovel } from "./types";
import s from "./BuscaImovel.module.css";

const TIPOS: { valor: TipoImovel; rotulo: string }[] = [
  { valor: "casa", rotulo: "Casa" },
  { valor: "apartamento", rotulo: "Apartamento" },
  { valor: "empreendimento", rotulo: "Empreendimento" },
  { valor: "sala-comercial", rotulo: "Sala Comercial" },
  { valor: "terreno", rotulo: "Terreno" },
];

function SelectComIcone({ icone, children }: { icone: ReactNode; children: ReactNode }) {
  return <div className={`${s.campo} ${s.selectBox}`}>{icone}{children}</div>;
}

export default function BuscaImovel() {
  const router = useRouter();
  const [f, setF] = useState<FiltrosBusca>(FILTROS_VAZIOS);
  const [modal, setModal] = useState(false);

  const ativos = [f.quartos, f.banheiros, f.mobiliado].filter(Boolean).length;

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    router.push(montarUrlBusca(f));
  };

  return (
    <>
      <form className={s.barra} onSubmit={enviar} role="search">
        <SelectComIcone icone={<Home size={18} aria-hidden />}>
          <select aria-label="Pretensão" value={f.pretensao}
            onChange={(e) => setF({ ...f, pretensao: e.target.value as Pretensao | "" })}>
            <option value="">Pretensão</option>
            <option value="comprar">Comprar</option>
            <option value="alugar">Alugar</option>
          </select>
        </SelectComIcone>

        <SelectComIcone icone={<Building2 size={18} aria-hidden />}>
          <select aria-label="Tipo imóvel" value={f.tipo}
            onChange={(e) => setF({ ...f, tipo: e.target.value as TipoImovel | "" })}>
            <option value="">Tipo imóvel</option>
            {TIPOS.map((t) => <option key={t.valor} value={t.valor}>{t.rotulo}</option>)}
          </select>
        </SelectComIcone>

        <div className={`${s.campo} ${s.busca}`}>
          <Search size={18} aria-hidden />
          <input type="search" aria-label="Buscar por código, condomínio, região ou bairro"
            placeholder="Digite código, condomínio, região, bairro..."
            list="bi-localidades" autoComplete="off"
            value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
        </div>

        <datalist id="bi-localidades">{LOCALIDADES.map((l) => <option key={l} value={l} />)}</datalist>
        <button type="button" className={s.mais} onClick={() => setModal(true)}>
          <SlidersHorizontal size={16} aria-hidden /> Mais filtros
          {ativos > 0 && <span className={s.contador} aria-label={`${ativos} filtros ativos`}>{ativos}</span>}
        </button>

        <button type="submit" className={s.enviar}>Encontrar imóvel</button>
      </form>

      <ModalFiltros
        aberto={modal}
        valores={{ quartos: f.quartos, banheiros: f.banheiros, mobiliado: f.mobiliado }}
        onAplicar={(v) => { setF((p) => ({ ...p, ...v })); setModal(false); }}
        onFechar={() => setModal(false)}
      />
    </>
  );
}
