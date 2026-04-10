import { TipoPeca, StatusPeca } from "../enums/index";

export class Peca {
  constructor(
    public nome: string,
    public tipo: TipoPeca,
    public fornecedor: string,
    public status: StatusPeca
  ) {}

  atualizarStatus(novo: StatusPeca) {
    this.status = novo;
  }

  exibirDetalhes(): string {
    return `${this.nome} - ${this.tipo} - ${this.fornecedor} - ${this.status}`;
  }

  toJSON() {
    return {
      nome: this.nome,
      tipo: this.tipo,
      fornecedor: this.fornecedor,
      status: this.status
    };
  }

  static fromJSON(json: any): Peca {
    return new Peca(
      json.nome,
      json.tipo,
      json.fornecedor,
      json.status
    );
  }
}