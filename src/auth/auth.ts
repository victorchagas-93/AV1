import jwt from "jsonwebtoken";
import { Funcionario } from "../models/Funcionario";

const SECRET = "segredo_simples";

export function gerarToken(func: Funcionario): string {
  return jwt.sign(
    { id: func.id, nivel: func.nivelPermissao },
    SECRET,
    { expiresIn: "1h" }
  );
}

export function verificarToken(token: string): any {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}