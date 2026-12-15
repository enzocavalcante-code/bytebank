import { TipoTransacao } from "./Tipo_transacao.js";
export type Transacao = {
    tipoTransacao: TipoTransacao;
    valor: number;
    data: Date;
}

