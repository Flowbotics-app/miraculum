# ✝ Miraculum — Sistema de Gestão de Loja Religiosa

Sistema web para gestão completa de uma loja de artigos religiosos católicos.
Desenvolvido com **HTML + CSS + JavaScript puro** e **Firebase Firestore** como banco de dados.

---

## 📁 Estrutura

```
miraculum/
├── index.html          # Dashboard (resumo do dia)
├── vendas.html         # Registro de vendas
├── estoque.html        # Produtos e controle de estoque
├── clientes.html       # Cadastro de clientes
├── historico.html      # Histórico de vendas e recibos
├── relatorios.html     # Relatórios financeiros por período
├── css/
│   └── style.css       # Estilos globais (mobile-first)
└── js/
    ├── firebase-config.js  # Configuração do Firebase (editar aqui)
    └── nav.js              # Menu de navegação global
```

---

## 🚀 Como usar

### 1. Criar o projeto Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um novo projeto
3. Ative o **Firestore Database** em modo de teste
4. Em *Configurações do Projeto → Geral*, copie as credenciais do app web

### 2. Configurar credenciais

Edite `js/firebase-config.js` e substitua os valores de exemplo:

```js
const firebaseConfig = {
  apiKey:            "SUA_API_KEY",
  authDomain:        "SEU_PROJETO.firebaseapp.com",
  projectId:         "SEU_PROJETO",
  ...
};
```

### 3. Abrir o sistema

Abra `index.html` em qualquer navegador moderno.
Recomendado usar um servidor local (ex: extensão *Live Server* do VS Code) para evitar restrições de CORS.

---

## 🔥 Coleções Firestore

| Coleção                  | Descrição                                      |
|--------------------------|------------------------------------------------|
| `produtos`               | Catálogo de produtos e estoque                 |
| `clientes`               | Cadastro de clientes                           |
| `vendas`                 | Registro de vendas com itens                   |
| `caixas`                 | Controle de abertura e fechamento de caixa     |
| `movimentacoes_caixa`    | Entradas e saídas registradas no caixa         |

---

## ✨ Funcionalidades

- **Dashboard** — vendas do dia, receita, lucro e alertas de estoque crítico
- **Estoque** — CRUD de produtos com cálculo automático de margem de lucro e alertas visuais
- **Clientes** — cadastro completo com histórico de compras por cliente
- **Vendas**
  - Carrinho multi-produto com venda avulsa (Consumidor Final)
  - **Caixa obrigatório** — qualquer forma de pagamento exige um caixa aberto
  - **Desconto (%)** — campo de desconto com exibição do valor descontado, novo total e percentual do lucro sacrificado
  - **Parcelamento** — disponível para Cartão de Crédito (1x a 12x), com valor por parcela calculado em tempo real
  - Baixa automática no estoque e lançamento no caixa (Dinheiro e PIX)
  - Recibo imprimível em janela isolada (somente o recibo, sem o restante da página)
- **Histórico**
  - Filtros por data, status, **forma de pagamento** e busca por cliente/produto
  - Visualização de recibo com desconto detalhado (subtotal → desconto → total)
  - Cancelamento com estorno de estoque e estorno no caixa (Dinheiro e PIX)
- **Relatórios** — KPIs do período, gráfico de barras por pagamento e produto, detalhamento diário
- **Responsivo** — funciona bem em celular, tablet e desktop

---

## 📋 Índices Firestore recomendados

Para que as consultas funcionem corretamente, crie os seguintes índices compostos
no console do Firestore (*Banco de dados → Índices → Composto*):

| Coleção  | Campos                                | Ordem  |
|----------|---------------------------------------|--------|
| `vendas` | `criadoEm` ASC, `status` ASC          | asc    |
| `vendas` | `status` ASC, `criadoEm` DESC         | desc   |
| `vendas` | `clienteId` ASC, `criadoEm` DESC      | desc   |

> O Firestore também sugere índices automaticamente quando uma consulta falha — basta clicar no link no console do navegador.
