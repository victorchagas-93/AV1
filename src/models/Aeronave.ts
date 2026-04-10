import { TipoAeronave } from "../enums/index";
import { Peca } from "./Peca";
import { Etapa } from "./Etapa";
import { Teste } from "./Teste";

export class Aeronave {
  public pecas: Peca[] = [];
  public etapas: Etapa[] = [];
  public testes: Teste[] = [];

  constructor(
    public codigo: string,
    public modelo: string,
    public tipo: TipoAeronave,
    public capacidade: number,
    public alcance: number
  ) {}

  exibirDetalhes(): string {
    const sep = "=".repeat(50);
    let texto = `${sep}\n`;
    texto += `AERONAVE: ${this.codigo}\n`;
    texto += `${sep}\n`;
    texto += `Modelo: ${this.modelo}\n`;
    texto += `Tipo: ${this.tipo}\n`;
    texto += `Capacidade: ${this.capacidade} passageiros\n`;
    texto += `Alcance: ${this.alcance} km\n\n`;

    texto += "PEÇAS:\n";
    if (this.pecas.length === 0) {
      texto += "Nenhuma peça cadastrada\n";
    } else {
      this.pecas.forEach((p, i) => {
        texto += `${i + 1}. ${p.exibirDetalhes()}\n`;
      });
    }

    texto += "\nETAPAS:\n";
    if (this.etapas.length === 0) {
      texto += "Nenhuma etapa cadastrada\n";
    } else {
      this.etapas.forEach((e, i) => {
        texto += `${i + 1}. ${e.exibirDetalhes()}\n`;
      });
    }

    texto += "\nTESTES:\n";
    if (this.testes.length === 0) {
      texto += "Nenhum teste realizado\n";
    } else {
      this.testes.forEach((t, i) => {
        texto += `${i + 1}. ${t.exibirDetalhes()}\n`;
      });
    }

    texto += `${sep}`;
    return texto;
  }

  toJSON(): object {
    return {
      codigo: this.codigo,
      modelo: this.modelo,
      tipo: this.tipo,
      capacidade: this.capacidade,
      alcance: this.alcance,
      pecas: this.pecas.map((p) => p.toJSON()),
      etapas: this.etapas.map((e) => e.toJSON()),
      testes: this.testes.map((t) => t.toJSON())
    };
  }

  static fromJSON(json: any): Aeronave {
    const aeronave = new Aeronave(
      json.codigo,
      json.modelo,
      json.tipo as TipoAeronave,
      json.capacidade,
      json.alcance
    );

    aeronave.pecas = (json.pecas || []).map((p: any) =>
      Peca.fromJSON(p)
    );

    aeronave.etapas = (json.etapas || []).map((e: any) =>
      Etapa.fromJSON(e)
    );

    aeronave.testes = (json.testes || []).map((t: any) =>
      Teste.fromJSON(t)
    );

    return aeronave;
  }
}