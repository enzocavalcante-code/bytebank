import Conta from "../types/Conta.js";
import SaldoComponent from "./saldo_component.js";
import ExtratoComponent from "./extrato_component.js";
const elementoFormulario = document.querySelector('.block-nova-transacao form');
elementoFormulario.addEventListener("submit", function (event) {
    try {
        event.preventDefault(); //posta dados sem atualizar a página
        if (!elementoFormulario.checkValidity()) {
            alert("Porfavor preencha todos os campos da transação!");
            return;
        }
        const inputTipoTransacao = elementoFormulario.querySelector('#tipoTransacao');
        const inputValor = elementoFormulario.querySelector('#valor');
        const inputData = elementoFormulario.querySelector('#data');
        let tipoTransacao = inputTipoTransacao.value; //String vinda precisa ser uma das definidas no TipoTransacao
        let valor = inputValor.valueAsNumber;
        let data = new Date(inputData.value = "00:00:00"); //para resolver problema de data no JS
        const novaTransacao = {
            tipoTransacao: tipoTransacao,
            valor: valor,
            data: data,
        };
        Conta.registrarTransacao(novaTransacao);
        SaldoComponent.atualizar();
        ExtratoComponent.atualizar();
        elementoFormulario.reset();
    }
    catch (erro) {
        alert(erro.message);
    }
});
