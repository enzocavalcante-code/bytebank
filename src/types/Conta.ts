import { TipoTransacao } from "./Tipo_transacao.js";
import { Transacao } from "./Transacao.js";

let saldo: number =3000;

const Conta = {
    getSaldo() {
        return saldo;
    },

    getDataAcesso(): Date {
        return new Date();
    },
    
    registrarTransacao(novaTransacao: Transacao): void{
        if(novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO){
                saldo += novaTransacao.valor;
            }
            else if (novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA|| novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_BOLETO){
                saldo -= novaTransacao.valor;
            }
            else{
                alert("Tipo de transação inválido!")
                return
            }
    },
}

export default Conta;// um item será importado (conta) então não é necessário {}