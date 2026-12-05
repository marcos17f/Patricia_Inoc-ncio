"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Contagem, FiltrosBusca, Mobiliado } from "./types";
import s from "./ModalFiltros.module.css";

type Avancados = Pick<FiltrosBusca, "quartos" | "banheiros" | "mobiliado">;

interface Props {
  aberto: boolean;
  valores: Avancados;
  onAplicar: (v: Avancados) => void;
  onFechar: () => void;
}

const CONTAGENS: Contagem[] = ["1", "2", "3", "4"];

export default function ModalFiltros({ aberto, valores, onAplicar, onFechar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [rascunho, setRascunho] = useState<Avancados>(valores);

  // Sincroniza o <dialog> nativo com a prop; ao abrir, o rascunho volta aos valores aplicados.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberto && !d.open) {
      setRascunho(valores);
      d.showModal();
    } else if (!aberto && d.open) d.close();
  }, [aberto, valores]);

  const set = <K extends keyof Avancados>(k: K, v: Avancados[K]) =>
    setRascunho((r) => ({ ...r, [k]: v }));

  return (
    <dialog
      ref={ref}
      className={s.modal}
      aria-labelledby="mf-titulo"
      onClose={onFechar} // cobre ESC e d.close()
      onClick={(e) => e.target === ref.current && onFechar()} // clique no backdrop
    >
      <header className={s.header}>
        <h2 id="mf-titulo">Mais filtros</h2>
        <button type="button" className={s.x} aria-label="Fechar" onClick={onFechar}>
          <X size={20} />
        </button>
      </header>

      <div className={s.body}>
        {(["quartos", "banheiros"] as const).map((k) => (
          <label key={k} className={s.campo}>
            <span>{k === "quartos" ? "Quartos" : "Banheiros"}</span>
            <select value={rascunho[k]} onChange={(e) => set(k, e.target.value as Contagem | "")}>
              <option value="">Qualquer</option>
              {CONTAGENS.map((n) => <option key={n} value={n}>{n}+</option>)}
            </select>
          </label>
        ))}
        <label className={s.campo}>
          <span>Mobiliado</span>
          <select value={rascunho.mobiliado} onChange={(e) => set("mobiliado", e.target.value as Mobiliado | "")}>
            <option value="">Indiferente</option>
            <option value="sim">Sim</option>
            <option value="nao">Não</option>
          </select>
        </label>
      </div>

      <footer className={s.footer}>
        <button type="button" className={s.fechar} onClick={onFechar}>Fechar</button>
        <button type="button" className={s.aplicar} onClick={() => onAplicar(rascunho)}>Aplicar</button>
      </footer>
    </dialog>
  );
}
