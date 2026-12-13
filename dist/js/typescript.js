//tipos primitivos
let valor = 3000;
let nome = '';
let isPago = false;
let qualquer = ''; //var que aceita qualquer coisa
qualquer = 22;
//arrays
const lista = []; //number[] array de números
lista.push(22, 45, 68, 11);
//Enum
var TipoTransacao;
(function (TipoTransacao) {
    TipoTransacao["DEPOSITO"] = "Dep\u00F3sito";
    TipoTransacao["TRANSFERENCIA"] = "Transfer\u00EAncia";
    TipoTransacao["PAGAMENTO_BOLETO"] = "Pagamento de Boleto";
})(TipoTransacao || (TipoTransacao = {}));
const novaTransacao = {
    tipoTransacao: TipoTransacao.PAGAMENTO_BOLETO,
    date: new Date(),
    valor: 0
};
