import { TipoTransacao } from "./Tipo_transacao.js";
let saldo = JSON.parse(localStorage.getItem("saldo") || "0");
const transacoes = JSON.parse(localStorage.getItem("transacoes") || "[]", (key, value) => {
    if (key === "data") {
        return new Date(value);
    }
    return value;
}) || []; //pega as informações e transforma em texto(se não tiver nada retorna um array vazio)
function debitar(valor) {
    if (valor <= 0) {
        throw new Error("O valor a ser debitado deve ser maior do que zero!");
    }
    if (valor > saldo) {
        throw new Error("Saldo insuficiênte!");
    }
    saldo -= valor;
    localStorage.setItem("saldo", saldo.toString());
}
function depositar(valor) {
    if (valor <= 0) {
        throw new Error("O valor a ser depositado deve ser maior do que zero!");
    }
    saldo += valor;
    localStorage.setItem("saldo", saldo.toString());
}
const Conta = {
    getSaldo() {
        return saldo;
    },
    getDataAcesso() {
        return new Date();
    },
    getGruposTransacoes() {
        const gruposTransacoes = [];
        const listaTransacoes = structuredClone(transacoes); //copia a estrutura do objeto 
        const transacoesOrdenadas = listaTransacoes.sort((t1, t2) => t2.data.getTime() - t1.data.getTime()); //ordenação de datas decrescente, compara as datas dessa maneira
        let labelAtualGrupoTransacao = "";
        for (let transacao of transacoesOrdenadas) {
            let labelGrupoTransacao = transacao.data.toLocaleDateString("pt-br", {
                month: "long",
                year: "numeric",
            });
            if (labelAtualGrupoTransacao != labelGrupoTransacao) {
                gruposTransacoes.push({
                    label: labelGrupoTransacao,
                    transacoes: [],
                });
            }
            gruposTransacoes.at(-1).transacoes.push(transacao); //pega a última posição e adiciona a última transação
        }
        return gruposTransacoes;
    },
    registrarTransacao(novaTransacao) {
        if (novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO) {
            depositar(novaTransacao.valor);
        }
        else if (novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA || novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_BOLETO) {
            debitar(novaTransacao.valor);
            novaTransacao.valor *= -1; //deixa como valor negativo no extrato
        }
        else {
            throw new Error("Tipo de transação inválido!");
        }
        transacoes.push(novaTransacao);
        console.log(this.getGruposTransacoes); //exibe todas as transações
        localStorage.setItem("transacoes", JSON.stringify(transacoes));
    },
};
export default Conta; // um item será importado (conta) então não é necessário {}
