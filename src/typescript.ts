//tipos primitivos
let valor = 3000;
let nome: string = '';
let isPago: boolean = false;
let qualquer: any = ''; //var que aceita qualquer coisa
qualquer = 22;

//arrays

const lista: number[] = [];  //number[] array de números
lista.push(22, 45, 68, 11)

//tipos personalizados (Type alias)
type Transacao = { //criado para seguir regras e objeto não sair fora do que esperado
    tipoTransacao: TipoTransacao;
    data: number;
    valor: number;
}

//Enum
enum TipoTransacao{//controle centralizado de valores fixos dentro da operação
    DEPOSITO = 'Depósito',
    TRANSFERENCIA = 'Transferência',
    PAGAMENTO_BOLETO = 'Pagamento de Boleto'

}
const novaTransacao = { //usando as vars com os tipos especificos criados
    tipoTransacao: TipoTransacao.PAGAMENTO_BOLETO,
    date: new Date(),
    valor: 0
}





