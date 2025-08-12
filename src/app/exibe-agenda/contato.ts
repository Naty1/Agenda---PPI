// contato.ts
export enum TipoContato {
  AMIGO = 'Amigo(a)',
  FAMILIA = 'Família',
  TRABALHO = 'Trabalho',
  OUTRO = 'Outro'
}

export class Contato {
  private nome: string;
  private telefone: string;
  private email: string;
  private aniversario: Date;
  private tipo: TipoContato;

  constructor(
    nome: string,
    telefone: string,
    email: string,
    aniversario: Date,
    tipo: TipoContato
  ) {
    this.nome = nome;
    this.telefone = telefone;
    this.email = email;
    this.aniversario = aniversario;
    this.tipo = tipo;
  }

  // Getters
  getNome(): string { return this.nome; }
  getTelefone(): string { return this.telefone; }
  getEmail(): string { return this.email; }
  getAniversario(): Date { return this.aniversario; }
  getTipo(): TipoContato { return this.tipo; }

  // Setters
  setNome(n: string): void { this.nome = n; }
  setTelefone(t: string): void { this.telefone = t; }
  setEmail(e: string): void { this.email = e; }
  setAniversario(a: Date): void { this.aniversario = a; }
  setTipo(t: TipoContato): void { this.tipo = t; }
}
