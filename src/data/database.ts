import * as fs from "fs";
import { Aeronave } from "../models/Aeronave";
import { Funcionario } from "../models/Funcionario";

const ARQ_AERONAVES = "aeronaves.json";
const ARQ_FUNCIONARIOS = "funcionarios.json";

export function salvarAeronaves(lista: Aeronave[]) {
  fs.writeFileSync(
    ARQ_AERONAVES,
    JSON.stringify(lista.map(a => a.toJSON()), null, 2)
  );
}

export function carregarAeronaves(): Aeronave[] {
  if (!fs.existsSync(ARQ_AERONAVES)) return [];

  const data = JSON.parse(fs.readFileSync(ARQ_AERONAVES, "utf-8"));
  return data.map((a: any) => Aeronave.fromJSON(a));
}

export function salvarFuncionarios(lista: Funcionario[]) {
  fs.writeFileSync(
    ARQ_FUNCIONARIOS,
    JSON.stringify(lista, null, 2)
  );
}

export function carregarFuncionarios(): Funcionario[] {
  if (!fs.existsSync(ARQ_FUNCIONARIOS)) return [];

  return JSON.parse(fs.readFileSync(ARQ_FUNCIONARIOS, "utf-8"));
}