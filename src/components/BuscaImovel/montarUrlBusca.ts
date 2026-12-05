import type { FiltrosBusca } from "./types";

/** Monta /imoveis?... omitindo campos vazios. */
export function montarUrlBusca(f: FiltrosBusca): string {
  const params = new URLSearchParams();
  for (const [chave, valor] of Object.entries(f)) {
    const v = valor.trim();
    if (v) params.set(chave, v);
  }
  const qs = params.toString();
  return qs ? `/imoveis?${qs}` : "/imoveis";
}
