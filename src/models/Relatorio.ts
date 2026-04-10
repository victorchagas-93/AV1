import * as fs from "fs";
import { Aeronave } from "./Aeronave";

export class Relatorio {
  gerar(aeronave: Aeronave): string {
    return `
===== RELATORIO FINAL =====

${aeronave.exibirDetalhes()}
`;
  }

  salvar(conteudo: string): string {
    const caminho = "./data/relatorio.txt";
    fs.writeFileSync(caminho, conteudo);
    return caminho;
  }
}