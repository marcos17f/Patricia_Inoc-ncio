export type Pretensao = "comprar" | "alugar";
export type TipoImovel = "casa" | "apartamento" | "empreendimento" | "sala-comercial" | "terreno";
export type Mobiliado = "sim" | "nao";
export type Contagem = "1" | "2" | "3" | "4";

// Campo vazio ("") = sem filtro.
export interface FiltrosBusca {
  pretensao: Pretensao | "";
  tipo: TipoImovel | "";
  q: string;
  quartos: Contagem | "";
  banheiros: Contagem | "";
  mobiliado: Mobiliado | "";
}

export const FILTROS_VAZIOS: FiltrosBusca = {
  pretensao: "", tipo: "", q: "", quartos: "", banheiros: "", mobiliado: "",
};
