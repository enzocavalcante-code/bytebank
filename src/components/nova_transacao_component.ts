import { TipoTransacao } from "../types/Tipo_transacao.js";

import { Transacao } from "../types/Transacao.js";

import { atualizarSaldo, getSaldo } from "./saldo_component.js";



const elementoFormulario = document.querySelector('.block-nova-transacao form') as HTMLFormElement;
elementoFormulario.addEventListener("submit", function(event){
    event.preventDefault();//posta dados sem atualizar a página
    if(!elementoFormulario.checkValidity()){
        alert("Porfavor preencha todos os campos da transação!");
        return
    }

    const inputTipoTransacao = elementoFormulario.querySelector('#tipoTransacao') as HTMLSelectElement;
    const inputValor = elementoFormulario.querySelector('#valor') as HTMLInputElement;
    const inputData = elementoFormulario.querySelector('#data') as HTMLInputElement;

    let tipoTransacao: TipoTransacao = inputTipoTransacao.value as TipoTransacao;//String vinda precisa ser uma das definidas no TipoTransacao
    let valor: number = inputValor.valueAsNumber;
    let data: Date = new Date (inputData.value);
    let saldo: number = getSaldo();

    if(tipoTransacao == TipoTransacao.DEPOSITO){
        saldo += valor;
    }
    else if (tipoTransacao == TipoTransacao.TRANSFERENCIA|| tipoTransacao == TipoTransacao.PAGAMENTO_BOLETO){
        saldo -=valor;
    }
    else{
        alert("Tipo de transação inválido!")
        return
    }
    
    atualizarSaldo(saldo);//adiciona o R$ na frente após atualizar

    const novaTransacao: Transacao = {//aceita apenas o que tem estipulado no type Transacao em Transacao.ts
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data,
    }
    console.log(novaTransacao);
    elementoFormulario.reset();
});