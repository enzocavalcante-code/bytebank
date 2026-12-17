<img src="assets/typescript-logo.svg" alt="Logo do TypeScript" width="180" align="right" />

<img src="assets/logo-bytebank.png" alt="Bytebank" width="300" />

<br />

**Aplicação de banco digital feita com TypeScript puro.** Registre depósitos, transferências e pagamentos de boleto, acompanhe o saldo e veja o extrato agrupado por mês. Os dados ficam salvos no navegador.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Target](https://img.shields.io/badge/target-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<br clear="right" />

---

## Funcionalidades

**Saldo**<br />
Mostra o saldo da conta corrente, formatado em reais (R$).

**Nova transação**<br />
Formulário para registrar depósito, transferência ou pagamento de boleto.

**Extrato**<br />
Lista as transações da mais recente para a mais antiga, agrupadas por mês.

**Validações**<br />
Bloqueia valores menores ou iguais a zero e débitos maiores que o saldo.

**Persistência**<br />
Saldo e transações ficam salvos no `localStorage` e continuam lá depois de recarregar a página.

## 🧠 Conceitos de TypeScript aplicados

- **Tipos primitivos e anotações**: `number`, `string`, `Date`, `void`, `HTMLElement`
- **`enum`**: `TipoTransacao` e `FormatoData` evitam erros de digitação em valores fixos
- **`type`**: `Transacao` e `GrupoTransacao` descrevem o formato dos dados
- **Módulos ES**: `import` e `export`, incluindo `export default` na `Conta`
- **Parâmetros com valor padrão**: `formatarData(data, formato = FormatoData.PADRAO)`
- **Reviver do `JSON.parse`**: transforma o texto salvo de volta em objetos `Date`
- **`noEmitOnError`**: o compilador não gera JavaScript quando o código tem erro

## 📁 Estrutura do projeto

```
📦 bytebank
├── 📂 src                      # código-fonte TypeScript
│   ├── main.ts                 # ponto de entrada
│   ├── 📂 components           # saldo, extrato e formulário de nova transação
│   ├── 📂 types                # Conta, Transacao, GrupoTransacao e enums
│   └── 📂 utils                # formatadores de moeda e data
├── 📂 dist                     # aplicação pronta para o navegador
│   ├── index.html
│   ├── 📂 css
│   ├── 📂 images
│   └── 📂 js                   # JavaScript gerado pelo compilador
└── tsconfig.json
```

## 🚀 Como executar

**1. Instale o TypeScript** (se ainda não tiver):

```bash
npm install -g typescript
```

**2. Compile o projeto.** O `tsc` lê o `tsconfig.json`, compila `src/` e grava o resultado em `dist/js/`:

```bash
tsc
```

Para recompilar sozinho a cada alteração:

```bash
tsc --watch
```

**3. Abra no navegador.** Como o projeto usa módulos ES, ele precisa de um servidor local. Abrir o `index.html` direto pelo arquivo não funciona. Use, por exemplo, a extensão **Live Server** do VS Code ou:

```bash
npx serve dist
```
