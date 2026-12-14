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
    
    elementoSaldo.textContent  = formatarMoeda(saldo)//adiciona o R$ na frente após atualizar

    const novaTransacao: Transacao = {//aceita apenas o que tem estipulado no type Transacao em Transacao.ts
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data,
    }
    console.log(novaTransacao);
    elementoFormulario.reset();
    
});