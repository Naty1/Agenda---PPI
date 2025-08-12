import { Component } from '@angular/core';
import { Contato, TipoContato } from './contato';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exibe-agenda',
  templateUrl: './exibe-agenda.html',
  standalone: false,
  styleUrl: './exibe-agenda.css'
})

export class ExibeAgenda {
  contatos: Contato[] = [];
  opcoesContato: string[] = Object.values(TipoContato);

  adicionar(nome: string, telefone: string, email: string, aniversario: string, tipo: string) {
    const data = new Date(aniversario.concat('T00:00:00'));
    console.log(data)
    const tipoContato = this.getTipoContato(tipo);
    const contato = new Contato(nome, telefone, email, data, tipoContato);
    this.contatos.push(contato);
  }

  private getTipoContato(str: string): TipoContato {
    switch (str) {
      case TipoContato.AMIGO: return TipoContato.AMIGO;
      case TipoContato.TRABALHO: return TipoContato.TRABALHO;
      case TipoContato.FAMILIA: return TipoContato.FAMILIA;
      default: return TipoContato.OUTRO;
    }
  }
}