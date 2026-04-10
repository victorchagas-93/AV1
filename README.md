# ✈️ Aerocode CLI

## 🛠️ Proposta do Projeto

Este projeto consiste no desenvolvimento de um sistema em linha de comando (CLI) utilizando TypeScript, com o objetivo de simular o processo de produção de aeronaves.

A aplicação foi estruturada com base em conceitos de programação orientada a objetos e segue os requisitos definidos no diagrama de classes proposto, contemplando desde o cadastro de aeronaves até a geração de relatórios finais.

O sistema permite gerenciar diferentes entidades envolvidas no processo produtivo, garantindo organização, controle e persistência dos dados em arquivos de texto.

---

## 🚀 Execução do Projeto

### 📌 Requisitos

- Node.js (versão 18 ou superior)
- npm instalado

---

### ▶️ Passo a passo

1. Acesse a pasta do projeto:
cd aerocode

2. Instale as dependências:
npm install

3. Execute o sistema:
npx ts-node src/index.ts

---

## 🔐 Acesso inicial

Na primeira execução, um usuário administrador é criado automaticamente:

Usuário: admin  
Senha: admin  
Permissão: ADMINISTRADOR

---

## 📦 Funcionalidades implementadas

### ✈️ Aeronaves
- Cadastro com código único
- Modelo, tipo, capacidade e alcance
- Listagem e visualização de detalhes completos

### 🔩 Peças
- Registro com nome, tipo e fornecedor
- Controle de status (produção, transporte, pronta)
- Associação com aeronaves

### 🏗️ Etapas de Produção
- Criação de etapas com prazo
- Controle de fluxo (ordem obrigatória)
- Início e finalização com validações

### 👷 Funcionários
- Cadastro com dados completos
- Sistema de autenticação
- Controle de acesso por nível:
  - Administrador
  - Engenheiro
  - Operador

### 🧪 Testes
- Registro de testes:
  - Elétrico
  - Hidráulico
  - Aerodinâmico
- Resultado: aprovado ou reprovado

### 📄 Relatório Final
- Geração de relatório completo da aeronave
- Inclui:
  - Dados da aeronave
  - Peças utilizadas
  - Etapas realizadas
  - Testes executados
- Exportação para arquivo .txt

### 💾 Persistência de Dados
- Armazenamento em arquivos JSON
- Dados mantidos entre execuções
- Estrutura simples em formato texto (ASCII)

---

## 🔐 Controle de Permissões

- Administrador → acesso total  
- Engenheiro → gerencia produção  
- Operador → atua nas etapas e peças  

---

## 📚 Estrutura Técnica

- TypeScript
- Programação Orientada a Objetos
- CLI (linha de comando)
- Persistência em arquivos locais
- Autenticação com JWT