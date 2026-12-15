import { formatarMoeda } from "../utils/formatters.js";

import { FormatoData } from "../types/FormatoData.js";

import { formatarData } from "../utils/formatters.js";

let saldo: number = 3000;

const elementoSaldo = document.querySelector('.saldo-valor .valor') as HTMLElement;
const elementoDataAcesso = document.querySelector('.block-saldo time') as HTMLElement;

if(elementoDataAcesso != null){
        const dataAcesso: Date = new Date();
        elementoDataAcesso.textContent = formatarData(dataAcesso, FormatoData.DIA_SEMANA_DIA_MES_ANO)
}//pt-br deixe apenas a formatação tem que botar tudo

export function getSaldo(): number{
        return saldo;
}

atualizarSaldo(saldo);
export function atualizarSaldo(novoSaldo: number): void{
        saldo = novoSaldo;
        if (elementoSaldo != null){
        elementoSaldo.textContent = formatarMoeda(saldo)//adiciona o R$ na frente
        };
}//atualiza o saldo