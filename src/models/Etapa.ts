import { StatusEtapa } from "../enums/index";
import { Funcionario } from "./Funcionario";

export class Etapa {
  public funcionarios: Funcionario[] = [];

  constructor(
    public nome: string,
    public prazo: string,
    public status: StatusEtapa = StatusEtapa.PENDENTE
  ) {}

  iniciar(etapaAnterior?: Etapa): boolean {
    if (this.status !== StatusEtapa.PENDENTE) return false;

    if (etapaAnterior && etapaAnterior.status !== StatusEtapa.CONCLUIDA) {
      return false;
    }

    this.status = StatusEtapa.ANDAMENTO;
    return true;
  }

  finalizar(): boolean {
    if (this.status !== StatusEtapa.ANDAMENTO) return false;

    this.status = StatusEtapa.CONCLUIDA;
    return true;
  }

  associarFuncionario(funcionario: Funcionario): boolean {
    if (this.funcionarios.find(f => f.id === funcionario.id)) {
      return false;
    }

    this.funcionarios.push(funcionario);
    return true;
  }

  exibirDetalhes(): string {
    return `${this.nome} - ${this.prazo} - ${this.status}`;
  }

  toJSON() {
    return {
      nome: this.nome,
      prazo: this.prazo,
      status: this.status,
      funcionarios: this.funcionarios
    };
  }

  static fromJSON(json: any): Etapa {
    const etapa = new Etapa(json.nome, json.prazo, json.status);
    etapa.funcionarios = json.funcionarios || [];
    return etapa;
  }
}