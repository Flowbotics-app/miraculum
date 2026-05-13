# ✝ Miraculum — Sistema de Gestão de Loja Religiosa

Sistema web para gestão completa de uma loja de artigos religiosos católicos.
Desenvolvido com **HTML + CSS + JavaScript puro** e **Firebase Firestore** como banco de dados.

---

## 📁 Estrutura

```
miraculum/
├── index.html              # Dashboard (resumo do dia)
├── vendas.html             # Registro de vendas
├── estoque.html            # Produtos e controle de estoque
├── clientes.html           # Cadastro de clientes
├── historico.html          # Histórico de vendas e recibos
├── relatorios.html         # Relatórios financeiros por período
├── caixa.html              # Controle de caixa (abertura/fechamento)
├── categorias.html         # Gerenciamento de categorias
├── perfil.html             # Perfil do usuário
├── login.html              # Autenticação
├── firestore.rules         # Regras de segurança do Firestore (RBAC)
├── firebase.json           # Configuração de deploy Firebase
├── css/
│   └── style.css           # Estilos globais (mobile-first)
└── js/
    ├── firebase-config.js  # Configuração do Firebase + utilitário escapeHtml()
    ├── auth.js             # Controle de autenticação e sessão
    └── nav.js              # Menu de navegação global e utilitários de formatação
```

---

## 🚀 Como usar

### 1. Criar o projeto Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um novo projeto
3. Ative o **Firestore Database** (modo de produção)
4. Ative o **Firebase Authentication** com o provedor E-mail/senha
5. Em *Configurações do Projeto → Geral*, copie as credenciais do app web

### 2. Configurar credenciais

Edite `js/firebase-config.js` e substitua os valores de exemplo:

```js
const firebaseConfig = {
  apiKey:            "SUA_API_KEY",
  authDomain:        "SEU_PROJETO.firebaseapp.com",
  projectId:         "SEU_PROJETO",
  storageBucket:     "SEU_PROJETO.firebasestorage.app",
  messagingSenderId: "SEU_SENDER_ID",
  appId:             "SEU_APP_ID"
};
```

### 3. Implantar as regras de segurança

```bash
firebase login
firebase deploy --only firestore:rules
```

### 4. Configurar perfis de usuário (Custom Claims)

Os usuários precisam ter a Custom Claim `role` definida via Firebase Admin SDK ou Cloud Function:

| Claim          | Valor        | Acesso                                      |
|----------------|--------------|---------------------------------------------|
| `role`         | `"admin"`    | Acesso total ao sistema                     |
| `role`         | `"vendedor"` | Registro de vendas e consulta de estoque    |
| `caixaAtual`   | `<caixaId>`  | ID do caixa vinculado ao vendedor (se aplicável) |

### 5. Abrir o sistema

Abra `index.html` em qualquer navegador moderno.
Recomenda-se um servidor local (ex: extensão *Live Server* do VS Code) para evitar restrições de CORS.

---

## 🔥 Coleções Firestore

| Coleção                | Descrição                                      |
|------------------------|------------------------------------------------|
| `usuarios`             | Perfis dos usuários (criados via Auth trigger) |
| `produtos`             | Catálogo de produtos e estoque                 |
| `categorias`           | Categorias de produtos                         |
| `clientes`             | Cadastro de clientes                           |
| `vendas`               | Registro de vendas com itens                   |
| `caixas`               | Controle de abertura e fechamento de caixa     |
| `movimentacoes_caixa`  | Entradas e saídas registradas no caixa         |
| `nfe_importadas`       | Chaves de NF-e importadas (controle de duplicatas) |
| `config`               | Configuração interna (ex: sentinela `caixaAtivo`) |

---

## ✨ Funcionalidades

- **Dashboard** — vendas do dia, receita, lucro e alertas de estoque crítico
- **Estoque** — CRUD de produtos com cálculo automático de margem de lucro, alertas visuais e importação de XML NF-e
- **Clientes** — cadastro completo com histórico de compras por cliente
- **Vendas**
  - Carrinho multi-produto com venda avulsa (Consumidor Final)
  - **Caixa obrigatório** — qualquer venda exige um caixa aberto
  - **Desconto (R$)** — com exibição do valor descontado, novo total e percentual do lucro sacrificado
  - **Parcelamento** — disponível para Cartão de Crédito (1x a 12x), com valor por parcela calculado em tempo real
  - Baixa atômica no estoque (transação Firestore) e lançamento no caixa (Dinheiro e PIX)
  - Recibo imprimível em janela isolada
- **Histórico**
  - Filtros por data, status, forma de pagamento e busca por cliente/produto
  - Visualização de recibo com desconto detalhado
  - Cancelamento com estorno de estoque (atômico) e estorno no caixa (Dinheiro e PIX)
- **Caixa** — abertura/fechamento com controle de saldo, sangrias/despesas e histórico de fechamentos
- **Relatórios** — KPIs do período, gráfico por forma de pagamento e por produto, detalhamento diário
- **Responsivo** — funciona bem em celular, tablet e desktop

---

## 🔒 Segurança

### Regras do Firestore (RBAC)

O arquivo `firestore.rules` implementa controle de acesso baseado em perfil (*role-based access control*):

| Coleção               | Admin          | Vendedor                                      |
|-----------------------|----------------|-----------------------------------------------|
| `usuarios`            | Lê qualquer    | Lê apenas o próprio                           |
| `produtos`            | Lê e escreve   | Somente leitura                               |
| `categorias`          | Lê e escreve   | Somente leitura                               |
| `clientes`            | Lê e escreve   | Somente leitura                               |
| `vendas`              | Lê e escreve   | Cria e lê apenas vendas do seu caixa          |
| `caixas`              | Lê e escreve   | Lê e atualiza (status=aberto) o seu caixa     |
| `movimentacoes_caixa` | Lê e escreve   | Cria e lê apenas do seu caixa; nunca edita    |
| `nfe_importadas`      | Lê e escreve   | Sem acesso                                    |
| `config`              | Lê e escreve   | Sem acesso                                    |

### Proteção contra XSS

Todos os dados do Firestore inseridos em `innerHTML` passam pela função `escapeHtml()` (definida em `js/firebase-config.js`), que escapa `&`, `<`, `>`, `"` e `'` antes da renderização.

### Transações atômicas (race conditions)

Três fluxos críticos usam `db.runTransaction()` para evitar condições de corrida:

| Operação          | Arquivo          | Garantia                                                        |
|-------------------|------------------|-----------------------------------------------------------------|
| `abrirCaixa()`    | `caixa.html`     | Sentinela `config/caixaAtivo` impede dois caixas abertos simultâneos |
| `confirmarVenda()`| `vendas.html`    | Lê e debita estoque atomicamente — estoque nunca fica negativo  |
| `cancelarVenda()` | `historico.html` | Idempotência garantida — duplo-clique não gera duplo estorno    |

---

## 📋 Índices Firestore recomendados

Crie os seguintes índices compostos no console do Firestore (*Banco de dados → Índices → Composto*):

| Coleção  | Campos                            | Ordem |
|----------|-----------------------------------|-------|
| `vendas` | `criadoEm` ASC, `status` ASC     | asc   |
| `vendas` | `status` ASC, `criadoEm` DESC    | desc  |
| `vendas` | `clienteId` ASC, `criadoEm` DESC | desc  |

> O Firestore também sugere índices automaticamente quando uma consulta falha — basta clicar no link exibido no console do navegador.
