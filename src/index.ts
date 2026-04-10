import * as readlineSync from "readline-sync";

import { Aeronave } from "./models/Aeronave";
import { Peca } from "./models/Peca";
import { Etapa } from "./models/Etapa";
import { Teste } from "./models/Teste";
import { Funcionario } from "./models/Funcionario";
import { Relatorio } from "./models/Relatorio";

import {
  TipoAeronave,
  TipoPeca,
  StatusPeca,
  NivelPermissao,
  TipoTeste,
  ResultadoTeste
} from "./enums";

import {
  salvarAeronaves,
  carregarAeronaves,
  salvarFuncionarios,
  carregarFuncionarios
} from "./data/database";

import { gerarToken } from "./auth/auth";

// ===================== DADOS =====================
let aeronaves: Aeronave[] = carregarAeronaves();
let funcionarios: Funcionario[] = carregarFuncionarios();
let usuarioLogado: Funcionario | null = null;

// ===================== UTIL =====================
function limpar() {
  console.clear();
}

function pausar() {
  readlineSync.question("\nPressione ENTER para continuar...");
}

function temPermissao(...niveis: NivelPermissao[]): boolean {
  return usuarioLogado !== null && niveis.includes(usuarioLogado.nivelPermissao);
}

// ===================== LOGIN =====================
function login(): boolean {
  limpar();
  console.log("=== LOGIN ===\n");

  const user = readlineSync.question("Usuario: ");
  const senha = readlineSync.question("Senha: ", { hideEchoBack: true });

  const encontrado = funcionarios.find(f => f.autenticar(user, senha));

  if (!encontrado) {
    console.log("\nLogin inválido.");
    pausar();
    return false;
  }

  usuarioLogado = encontrado;

  const token = gerarToken(encontrado);
  console.log("\nLogin realizado com sucesso!");
  console.log("Token:", token);

  pausar();
  return true;
}

// ===================== AERONAVES =====================
function cadastrarAeronave() {
  if (!temPermissao(NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO)) {
    console.log("Sem permissão.");
    pausar();
    return;
  }

  limpar();
  console.log("=== CADASTRAR AERONAVE ===\n");

  const codigo = readlineSync.question("Codigo: ").trim();

  if (aeronaves.find(a => a.codigo === codigo)) {
    console.log("\nCodigo já existe.");
    pausar();
    return;
  }

  const modelo = readlineSync.question("Modelo: ").trim();

  const tipoIndex = readlineSync.keyInSelect(
    Object.values(TipoAeronave),
    "Tipo:",
    { cancel: false }
  );

  const tipo = Object.values(TipoAeronave)[tipoIndex] as TipoAeronave;

  const capacidade = parseInt(readlineSync.question("Capacidade: "));
  const alcance = parseInt(readlineSync.question("Alcance: "));

  const nova = new Aeronave(codigo, modelo, tipo, capacidade, alcance);

  aeronaves.push(nova);
  salvarAeronaves(aeronaves);

  console.log("\nAeronave cadastrada!");
  pausar();
}

function listarAeronaves() {
  limpar();
  console.log("=== AERONAVES ===\n");

  if (aeronaves.length === 0) {
    console.log("Nenhuma aeronave.");
  } else {
    aeronaves.forEach((a, i) => {
      console.log(`${i + 1}. ${a.codigo} - ${a.modelo}`);
    });
  }

  pausar();
}

function selecionarAeronave(): Aeronave | null {
  if (aeronaves.length === 0) {
    console.log("Nenhuma aeronave.");
    pausar();
    return null;
  }

  const index = readlineSync.keyInSelect(
    aeronaves.map(a => `${a.codigo} - ${a.modelo}`),
    "Selecione:",
    { cancel: true }
  );

  if (index === -1) return null;
  return aeronaves[index] ?? null;
}

// ===================== PEÇAS =====================
function adicionarPeca() {
  if (!temPermissao(NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO)) {
    console.log("Sem permissão.");
    pausar();
    return;
  }

  limpar();
  console.log("=== ADICIONAR PEÇA ===\n");

  const aeronave = selecionarAeronave();
  if (!aeronave) return;

  const nome = readlineSync.question("Nome: ").trim();

  const tipoIndex = readlineSync.keyInSelect(
    Object.values(TipoPeca),
    "Tipo:",
    { cancel: false }
  );

  const tipo = Object.values(TipoPeca)[tipoIndex] as TipoPeca;

  const fornecedor = readlineSync.question("Fornecedor: ").trim();

  const statusIndex = readlineSync.keyInSelect(
    Object.values(StatusPeca),
    "Status:",
    { cancel: false }
  );

  const status = Object.values(StatusPeca)[statusIndex] as StatusPeca;

  const peca = new Peca(nome, tipo, fornecedor, status);

  aeronave.pecas.push(peca);
  salvarAeronaves(aeronaves);

  console.log("\nPeça adicionada!");
  pausar();
}

// ===================== ETAPAS =====================
function adicionarEtapa() {
  if (!temPermissao(NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO)) {
    console.log("Sem permissão.");
    pausar();
    return;
  }

  limpar();
  console.log("=== ADICIONAR ETAPA ===\n");

  const aeronave = selecionarAeronave();
  if (!aeronave) return;

  const nome = readlineSync.question("Nome: ").trim();
  const prazo = readlineSync.question("Prazo: ").trim();

  aeronave.etapas.push(new Etapa(nome, prazo));
  salvarAeronaves(aeronaves);

  console.log("\nEtapa criada!");
  pausar();
}

function iniciarEtapa() {
  limpar();
  const aeronave = selecionarAeronave();
  if (!aeronave) return;

  const index = readlineSync.keyInSelect(
    aeronave.etapas.map(e => `${e.nome} (${e.status})`),
    "Escolha etapa:"
  );

  if (index === -1) return;

  const etapa = aeronave.etapas[index];
  if (!etapa) return;

  const anterior = index > 0 ? aeronave.etapas[index - 1] : undefined;

  if (!etapa.iniciar(anterior)) {
    console.log("Erro ao iniciar etapa.");
  } else {
    salvarAeronaves(aeronaves);
    console.log("Etapa iniciada!");
  }

  pausar();
}

// ===================== TESTES =====================
function registrarTeste() {
  limpar();
  const aeronave = selecionarAeronave();
  if (!aeronave) return;

  const tipoIndex = readlineSync.keyInSelect(
    Object.values(TipoTeste),
    "Tipo:",
    { cancel: false }
  );

  const tipo = Object.values(TipoTeste)[tipoIndex] as TipoTeste;

  const resultadoIndex = readlineSync.keyInSelect(
    Object.values(ResultadoTeste),
    "Resultado:",
    { cancel: false }
  );

  const resultado = Object.values(ResultadoTeste)[resultadoIndex] as ResultadoTeste;

  aeronave.testes.push(new Teste(tipo, resultado));

  salvarAeronaves(aeronaves);
  console.log("Teste registrado!");
  pausar();
}

// ===================== RELATÓRIO =====================
function gerarRelatorio() {
  limpar();
  const aeronave = selecionarAeronave();
  if (!aeronave) return;

  const relatorio = new Relatorio();
  const conteudo = relatorio.gerar(aeronave);
  const caminho = relatorio.salvar(conteudo);

  console.log("\nRelatório gerado:");
  console.log(conteudo);
  console.log(`\nSalvo em: ${caminho}`);

  pausar();
}

// ===================== MENU =====================
function menu() {
  while (true) {
    limpar();
    console.log("=== MENU PRINCIPAL ===\n");

    console.log("1. Cadastrar Aeronave");
    console.log("2. Listar Aeronaves");
    console.log("3. Adicionar Peça");
    console.log("4. Adicionar Etapa");
    console.log("5. Iniciar Etapa");
    console.log("6. Registrar Teste");
    console.log("7. Gerar Relatório");
    console.log("0. Sair");

    const op = readlineSync.question("Opcao: ");

    if (op === "1") cadastrarAeronave();
    else if (op === "2") listarAeronaves();
    else if (op === "3") adicionarPeca();
    else if (op === "4") adicionarEtapa();
    else if (op === "5") iniciarEtapa();
    else if (op === "6") registrarTeste();
    else if (op === "7") gerarRelatorio();
    else break;
  }
}

// ===================== MAIN =====================
function main() {
  if (funcionarios.length === 0) {
    funcionarios.push(
      new Funcionario(
        "1",
        "Admin",
        "",
        "",
        "admin",
        "admin",
        NivelPermissao.ADMINISTRADOR
      )
    );
    salvarFuncionarios(funcionarios);
  }

  while (true) {
    if (login()) {
      menu();
    } else {
      const retry = readlineSync.keyInYN("Tentar novamente?");
      if (!retry) break;
    }
  }
}

main();