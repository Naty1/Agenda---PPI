import { Component } from '@angular/core';
import { ExibeAgenda } from "./exibe-agenda/exibe-agenda";

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Agenda';
}
