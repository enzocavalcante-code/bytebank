import { TipoTransacao } from "../types/Tipo_transacao.js";
import { Transacao } from "../types/Transacao.js";
import Conta from "../types/Conta.js";
import SaldoComponent from "./saldo_component.js";
import ExtratoComponent from "./extrato_component.js";


const elementoFormulario = document.querySelector('.block-nova-transacao form') as HTMLFormElement;
elementoFormulario.addEventListener("submit", function(event){
try 
{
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
        let data: Date = new Date (inputData.value = "00:00:00");//para resolver problema de data no JS
        

        const novaTransacao: Transacao = {//aceita apenas o que tem estipulado no type Transacao em Transacao.ts
            tipoTransacao: tipoTransacao,
            valor: valor,
            data: data,
        }

        Conta.registrarTransacao(novaTransacao);
        SaldoComponent.atualizar();
        ExtratoComponent.atualizar();
        elementoFormulario.reset();
}
    catch(erro) {
        alert(erro.message);
    }
});


