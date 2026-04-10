import { TipoTeste, ResultadoTeste } from "../enums/index";

export class Teste {
  constructor(
    public tipo: TipoTeste,
    public resultado: ResultadoTeste
  ) {}

  exibirDetalhes(): string {
    return `${this.tipo} - ${this.resultado}`;
  }

  toJSON() {
    return {
      tipo: this.tipo,
      resultado: this.resultado
    };
  }

  static fromJSON(json: any): Teste {
    return new Teste(json.tipo, json.resultado);
  }
}